package com.app.backend.controller;


import com.app.backend.dto.request.ChangePasswordRequest;
import com.app.backend.dto.request.ResetPasswordRequest;
import com.app.backend.dto.request.ResetPasswordCodeRequest;
import com.app.backend.dto.request.SignInRequest;
import com.app.backend.dto.request.SignUpRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.dto.response.SignInResponse;
import com.app.backend.dto.response.TokenResponse;
import com.app.backend.service.AuthService;
import com.app.backend.service.SimpleServiceFactory;

import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.NoSuchElementException;

import org.springframework.http.HttpStatus;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Authentication", description = "Authentication API")
@RequestMapping("/api/v1/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(SimpleServiceFactory simpleServiceFactory) {
        this.authService = (AuthService) simpleServiceFactory.getService("Auth");
    }

   
    @PostMapping("/token")
    public ResponseEntity<?> getToken(@RequestParam String username, @RequestParam String password) {
        try {
            SignInRequest signInRequest = SignInRequest.builder()
                .email(username)
                .password(password)
                .build();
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

    @PostMapping("/admin/signup")
    public ResponseEntity<?> adminSignUp(@RequestBody SignUpRequest signUpRequest) {
        try {
            authService.adminSignUp(signUpRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Admin sign up successful").build(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Admin sign up failed").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordRequest changePasswordRequest) {
        try {
            System.out.println(changePasswordRequest);
            authService.changePassword(changePasswordRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Password changed successfully").build(),
                    HttpStatus.OK);
        } catch (BadCredentialsException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        }
        catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(@RequestBody ResetPasswordCodeRequest resetPasswrodRequest) {
        try {
            authService.forgotPassword(resetPasswrodRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Code Saved to backend").build(),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
        catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Error saving code").build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/confirm-code")
    public ResponseEntity<?> confirmCode(@RequestBody ResetPasswordCodeRequest resetPasswrodRequest) {
        try {
            authService.confirmCode(resetPasswrodRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Code Confirmed").build(),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
        catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(@RequestBody ResetPasswordRequest resetPasswrodRequest) {
        try {
            authService.resetPassword(resetPasswrodRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Password Reset Successful").build(),
                    HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
        catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Error reseting password").build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

   


}
