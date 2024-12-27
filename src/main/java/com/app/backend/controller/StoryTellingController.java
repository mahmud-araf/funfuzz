package com.app.backend.controller;

import java.util.NoSuchElementException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.app.backend.dto.request.StoryRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.SimpleServiceFactory;
import com.app.backend.service.StoryTellingService;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Story Telling", description = "Story Telling API")
@RequestMapping("/api/v1/story-telling")
public class StoryTellingController {

    private final StoryTellingService storyTellingService;

    public StoryTellingController(SimpleServiceFactory simpleServiceFactory) {
        this.storyTellingService = (StoryTellingService) simpleServiceFactory.getService("StoryTelling");
    }

    @PostMapping
    public ResponseEntity<?> createStory(@RequestBody StoryRequest storyRequest) {
        try {
            storyTellingService.createStory(storyRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Story created successfully").build(), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to create story").build(), HttpStatus.BAD_REQUEST);
        }
    }


    @GetMapping("/{id}")
    public ResponseEntity<?> getStory(@PathVariable Long id) {
        try {
            return new ResponseEntity<>(storyTellingService.getStory(id), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/all")
    public ResponseEntity<?> getAllStories() {
        return ResponseEntity.ok(storyTellingService.getAllStories());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteStory(@PathVariable Long id) {
        try {
            storyTellingService.deleteStory(id);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Story deleted successfully").build(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to delete story").build(), HttpStatus.BAD_REQUEST);
        }
    }
}