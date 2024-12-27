package com.app.backend.controller;

import java.io.IOException;
import java.util.NoSuchElementException;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.AnimalARService;
import com.app.backend.service.SimpleServiceFactory;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Animal AR", description = "Animal AR API")
@RequestMapping("/api/v1")
public class AnimalARController {

    private final AnimalARService animalARService; 


    public AnimalARController(SimpleServiceFactory simpleServiceFactory) {
        this.animalARService = (AnimalARService) simpleServiceFactory.getService("AnimalAR");
    }

    @PostMapping(path = "/animal-ar", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> createAnimalAR(
            @RequestParam String name,
            @RequestPart(value="file",required = true) MultipartFile file) {
        try {
            animalARService.createAnimalAR(name, file);
            return new ResponseEntity<>(
                    AppResponse.builder().type("success").message("Animal AR Model added successfully").build(),
                    HttpStatus.CREATED);
        } catch (IOException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping(path="/animal-ar/{id}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<?> updateAnimalAR(@PathVariable Long id, @RequestParam(required = false) String name,
            @RequestPart(value="file", required=false) MultipartFile file) {
        try {
            animalARService.updateAnimalAR(id, name, file);
            return new ResponseEntity<>(
                    AppResponse.builder().type("success").message("Animal AR Model updated successfully").build(),
                    HttpStatus.OK);
        } catch (IOException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/animal-ar/{id}")
    public ResponseEntity<?> getAnimalAR(@PathVariable Long id) {
        try {
            return new ResponseEntity<>(animalARService.getAnimalAR(id), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/animal-ar/all")
    public ResponseEntity<?> getAllAnimalAR() {
        try {
            return new ResponseEntity<>(animalARService.getAllAnimalARs(), HttpStatus.OK);
        } catch (IllegalStateException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/animal-ar/{id}")
    public ResponseEntity<?> deleteAnimalAR(@PathVariable Long id) {
        try {
            animalARService.deleteAnimalAR(id);
            return new ResponseEntity<>(
                    AppResponse.builder().type("success").message("Animal AR Model deleted successfully").build(),
                    HttpStatus.OK);
        } catch (IOException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.BAD_REQUEST);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(),
                    HttpStatus.NOT_FOUND);
        }
    }

}
