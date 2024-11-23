package com.app.backend.controller;


import com.app.backend.dto.request.SignInRequest;
import com.app.backend.dto.request.SignUpRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.dto.response.SignInResponse;
import com.app.backend.dto.response.TokenResponse;
import com.app.backend.service.AuthService;
import io.swagger.v3.oas.annotations.tags.Tag;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Authentication", description = "Authentication API")
@RequestMapping("/api/v1/auth")
public class AuthController {


    @Autowired
    private AuthService authService;

   
    @PostMapping("/token")
    public ResponseEntity<?> getToken(@RequestParam String username, @RequestParam String password) {
        try {
            SignInRequest signInRequest = new SignInRequest(username, password);
            SignInResponse signInResponse = authService.signIn(signInRequest);
            return ResponseEntity.ok(new TokenResponse(signInResponse.getToken(), "bearer"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody SignInRequest signInRequest) {

        if (authService.checkBan(signInRequest.getEmail())) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("User is banned").build(), HttpStatus.FORBIDDEN);
        }
        try {
            return ResponseEntity.ok(authService.signIn(signInRequest));
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Invalid Email or Password").build(), HttpStatus.UNAUTHORIZED);
        }
    }

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(
        @RequestBody SignUpRequest signUpRequest
        ) {

        if (authService.checkUserExists(signUpRequest.getEmail())) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("User already exists").build(), HttpStatus.BAD_REQUEST);
        }

        try {
            authService.signUp(signUpRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Sign up Successful").build(),
            HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Sign up failed.").build(),
                    HttpStatus.BAD_REQUEST);
        }

    }

   


}
