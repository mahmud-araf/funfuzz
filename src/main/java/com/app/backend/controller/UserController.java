package com.app.backend.controller;

import java.io.IOException;
import java.util.NoSuchElementException;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.app.backend.dto.request.UserUpdateRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.dto.response.UserResponse;
import com.app.backend.service.SimpleServiceFactory;
import com.app.backend.service.UserService;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "User", description = "User API")
@RequestMapping("/api/v1/user")
public class UserController {

    private final UserService userService;

    public UserController(SimpleServiceFactory simpleServiceFactory) {
        this.userService = (UserService) simpleServiceFactory.getService("User");
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @PutMapping(path = "/profile-pic/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> setProfilePic(@PathVariable Long id,
            @RequestPart(value = "file", required = true) MultipartFile file) {
        try {
            userService.setProfilePic(id, file);
            return new ResponseEntity<>(
                    AppResponse.builder().type("success").message("Profile Picture updated successfully").build(),
                    HttpStatus.OK);

        } catch (IOException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
        catch (IllegalStateException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/me")
    public ResponseEntity<?> updateMe(@RequestBody UserUpdateRequest userUpdateRequest) {
        try {
            userService.updateUser(userUpdateRequest);
            return new ResponseEntity<>(
                    AppResponse.builder().type("success").message("User Profile updated successfully").build(),
                    HttpStatus.OK);

        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        } 
    }
  
    @GetMapping("/me")
    public ResponseEntity<?> getMe() {
        UserResponse userResponse = userService.getCurrentUser();

        if(userResponse == null)
        {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("User not Authorized").build(), HttpStatus.UNAUTHORIZED);
        }

        return new ResponseEntity<>(userResponse, HttpStatus.OK);
    }

    @PutMapping("/{userId}/toggle-ban")
    public ResponseEntity<?> toggleBan(@PathVariable Long userId) {
        try {
            AppResponse response = userService.toggleBan(userId);
            return new ResponseEntity<>(response, HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.BAD_REQUEST);
        }
    }
}
