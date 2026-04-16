package com.app.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class SignInResponse {

    private String email;

    private String role;

    private String token;

    private String tokenType;
}

// Http Request Data -> Request 
// Http Response Data -> Response //DTO

// class Model 