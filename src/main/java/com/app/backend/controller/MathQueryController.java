package com.app.backend.controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.app.backend.dto.request.MathQueryRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.MathQueryService;
import com.app.backend.service.SimpleServiceFactory;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Math Quiz", description = "Math Quiz API")
@RequestMapping("/api/v1")
public class MathQueryController {

    private final MathQueryService mathQueryService;


    public MathQueryController(SimpleServiceFactory simpleServiceFactory) {
        this.mathQueryService = (MathQueryService) simpleServiceFactory.getService("MathQuery");
    }

    @PostMapping("/math-quiz")
    public ResponseEntity<?> createMathQuery(@RequestBody MathQueryRequest mathQueryRequest) {
        try {
            
            mathQueryService.createMathQuery(mathQueryRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Query added successfully").build(),HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("This Query Already Exists").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/math-quiz/{id}")
    public ResponseEntity<?> updateMathQuery(@PathVariable Long id, @RequestBody MathQueryRequest mathQueryRequest) {
        try {
            mathQueryService.updateMathQuery(id,mathQueryRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Query updated successfully").build(),HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/math-quiz/{type}")
    public ResponseEntity<?> getMathQueries(@PathVariable String type) {
        return new ResponseEntity<>(mathQueryService.getMathQueries(type), HttpStatus.OK);
    }

    @DeleteMapping("/math-quiz/{id}")
    public ResponseEntity<?> deleteMathQuery(@PathVariable Long id) {
        try
        {
            mathQueryService.deleteMathQuery(id);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Query deleted successfully").build(),HttpStatus.OK);
        }
        catch(Exception e)
        {
            System.out.println(e.getMessage());
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),HttpStatus.NOT_FOUND);
        }
    }
    
}
