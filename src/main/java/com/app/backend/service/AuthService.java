package com.app.backend.service;

import com.app.backend.dto.request.ChangePasswordRequest;
import com.app.backend.dto.request.ResetPasswordCodeRequest;
import com.app.backend.dto.request.ResetPasswordRequest;
import com.app.backend.dto.request.SignInRequest;
import com.app.backend.dto.request.SignUpRequest;
import com.app.backend.dto.response.SignInResponse;
import com.app.backend.model.ResetPasswordCode;
import com.app.backend.model.Role;
import com.app.backend.model.User;
import com.app.backend.repo.ResetPasswordCodeRepository;
import com.app.backend.repo.UserRepository;

import java.util.NoSuchElementException;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;


@Service
public class AuthService implements BasicService {


    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResetPasswordCodeRepository resetPasswordCodeRepository;

    @Autowired
    private JWTService jwtService;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationProvider authenticationProvider;

    @Override
    public String getServiceName() {
        return "Auth";
    }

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

    public void signUp(SignUpRequest signUpRequest) throws Exception {

        User user = modelMapper.map(signUpRequest, User.class);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole(Role.ROLE_USER);
        user.setAccountVerified(true);
        user.setBanned(false);
        userRepository.save(user);

    }

    public void adminSignUp(SignUpRequest signUpRequest) throws Exception {
        User user = modelMapper.map(signUpRequest, User.class);
        user.setPassword(passwordEncoder.encode(signUpRequest.getPassword()));
        user.setRole(Role.ROLE_ADMIN);
        user.setAccountVerified(true);
        user.setBanned(false);
        userRepository.save(user);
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

    public void changePassword(ChangePasswordRequest changePasswordRequest) throws BadCredentialsException, NoSuchElementException
    {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            User user = (User) authentication.getPrincipal();

            if(!passwordEncoder.matches(changePasswordRequest.getOldPassword(), user.getPassword())){
                throw new BadCredentialsException("Old password is incorrect");
            }

            user.setPassword(passwordEncoder.encode(changePasswordRequest.getNewPassword()));
            userRepository.save(user);
        }
        else{
            throw new NoSuchElementException("User not found");
        }
        
    }

    public void forgotPassword(ResetPasswordCodeRequest resetPasswrodRequest) throws NoSuchElementException, Exception {
        User user = userRepository.findByEmail(resetPasswrodRequest.getEmail()).orElseThrow(() -> new NoSuchElementException("User not found"));
        
        ResetPasswordCode resetPasswordCode = new ResetPasswordCode();
        resetPasswordCode.setEmail(user.getEmail());
        resetPasswordCode.setCode(resetPasswrodRequest.getCode());

        if(resetPasswordCodeRepository.existsById(user.getEmail())){
            resetPasswordCodeRepository.deleteById(user.getEmail());
        }

        resetPasswordCodeRepository.save(resetPasswordCode);
    }

    public void confirmCode(ResetPasswordCodeRequest resetPasswrodRequest) throws NoSuchElementException, Exception {
        ResetPasswordCode resetPasswordCode = resetPasswordCodeRepository.findById(resetPasswrodRequest.getEmail()).orElseThrow(() -> new NoSuchElementException("Code not found"));

        if(!resetPasswordCode.getCode().equals(resetPasswrodRequest.getCode())){
            throw new Exception("Code does not match");
        }
        else
        {
            resetPasswordCodeRepository.deleteById(resetPasswrodRequest.getEmail());
        }

        
    }

    public void resetPassword(ResetPasswordRequest resetPasswrodRequest) throws NoSuchElementException, Exception {
        User user = userRepository.findByEmail(resetPasswrodRequest.getEmail()).orElseThrow(() -> new NoSuchElementException("User not found"));
        user.setPassword(passwordEncoder.encode(resetPasswrodRequest.getPassword()));
        userRepository.save(user);
    }
}
