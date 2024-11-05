package com.app.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MathQueryResponse {
    private Long id;
    private String query;
    private String answer;
    private String type;
    private String options[];
}
