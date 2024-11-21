package com.app.backend.service;

import com.app.backend.dto.request.SignInRequest;
import com.app.backend.dto.request.SignUpRequest;
import com.app.backend.dto.response.SignInResponse;
import com.app.backend.dto.response.SignUpResponse;
import com.app.backend.model.Role;
import com.app.backend.model.User;
import com.app.backend.repo.UserRepository;



import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JWTService jwtService;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationProvider authenticationProvider;

    


    public SignInResponse signIn(SignInRequest signInRequest) throws Exception {

        authenticationProvider.authenticate(new UsernamePasswordAuthenticationToken(signInRequest.getEmail(), signInRequest.getPassword()));

        User user = userRepository.findByEmail(signInRequest.getEmail()).orElseThrow(() -> new Exception("User not found"));

        String token = jwtService.generateToken(user);

        return SignInResponse.builder().
                email(user.getEmail()).
                role(user.getRole()).
                token(token).
                tokenType("Bearer").
                build();
    }

    public SignUpResponse signUp(SignUpRequest signUpRequest) throws Exception {

        User user = modelMapper.map(signUpRequest, User.class);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole(Role.ROLE_USER);
        user.setAccountVerified(true);
        user.setBanned(false);
        userRepository.save(user);

        return SignUpResponse.builder().
                id(user.getId()).
                email(user.getEmail()).
                name(user.getName()).
                role(user.getRole()).build();
    }

    public boolean checkBan(String email) {
        User user = userRepository.findByEmail(email).orElse(null);
        if (user != null) {
            return user.isBanned();
        }
        return false;
    }

    public boolean checkUserExists(String email) {
        return userRepository.existsByEmail(email);
    }
}
