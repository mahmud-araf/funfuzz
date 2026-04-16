package com.app.backend.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MathQueryRequest {

    private String query;

    private String answer;

    private String type; 
}
