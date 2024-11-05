package com.app.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.app.backend.dto.request.MathQueryRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.MathQueryService;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;

@RestController
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
@Tag(name = "Math Quiz", description = "Math Quiz API")
@RequestMapping("/api/v1/math-quiz")
public class MathQueryController {

    @Autowired
    private MathQueryService mathQueryService;


    @PostMapping("/create")
    public ResponseEntity<?> createMathQuery(@RequestBody MathQueryRequest mathQueryRequest) {
        try {
            
            mathQueryService.createMathQuery(mathQueryRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Query added successfully").build(),HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("This Query Already Exists").build(), HttpStatus.BAD_REQUEST);
        }
    }
    
}
