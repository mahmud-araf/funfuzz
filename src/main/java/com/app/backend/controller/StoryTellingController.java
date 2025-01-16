package com.app.backend.controller;

import java.util.NoSuchElementException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.app.backend.dto.request.StoryRequest;
import com.app.backend.dto.request.URLRequest;
import com.app.backend.dto.request.StoryImagesRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.SimpleServiceFactory;
import com.app.backend.service.StoryTellingService;

import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Story Telling", description = "Story Telling API")
@RequestMapping("/api/v1")
public class StoryTellingController {
    private final StoryTellingService storyTellingService;

    public StoryTellingController(SimpleServiceFactory simpleServiceFactory) {
        this.storyTellingService = (StoryTellingService) simpleServiceFactory.getService("StoryTelling");
    }

    @PostMapping("/story-telling")
    public ResponseEntity<?> createStory(@RequestBody StoryRequest storyRequest) {
        try {
            return new ResponseEntity<>(storyTellingService.createStory(storyRequest), HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to create story").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/story-telling/{id}/images")
    public ResponseEntity<?> updateImagesToStory(@PathVariable Long id, @RequestBody StoryImagesRequest storyImagesRequest) {
        try {
            storyTellingService.updateImagesToStory(id, storyImagesRequest);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Images added successfully").build(), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/story-telling/{id}/audio")
    public ResponseEntity<?> updateAudioToStory(@PathVariable Long id, @RequestBody URLRequest request) {
        try {
            storyTellingService.updateAudioToStory(id, request.getUrl());
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Audio added successfully").build(), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to add audio").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/story-telling/{id}/video")
    public ResponseEntity<?> updateVideoToStory(@PathVariable Long id, @RequestBody URLRequest request) {
        try {
            storyTellingService.updateVideoToStory(id, request.getUrl());
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Video added successfully").build(), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to add video").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @PutMapping("/story-telling/{id}/pdf")
    public ResponseEntity<?> updatePdfToStory(@PathVariable Long id, @RequestBody URLRequest request) {
        try {
            storyTellingService.updatePdfToStory(id, request.getUrl());
            return new ResponseEntity<>(AppResponse.builder().type("success").message("PDF added successfully").build(), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to add PDF").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @GetMapping("/story-telling/{id}")
    public ResponseEntity<?> getStory(@PathVariable Long id) {
        try {
            return new ResponseEntity<>(storyTellingService.getStory(id), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        }
    }

    @GetMapping("/story-telling/all")
    public ResponseEntity<?> getAllStories() {
        return ResponseEntity.ok(storyTellingService.getAllStories());
    }

    @GetMapping("/story-telling/user")
    public ResponseEntity<?> getStoriesByUser() {
        try {
            return ResponseEntity.ok(storyTellingService.getStoriesByUser());
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        }
    }

    @DeleteMapping("/story-telling/{id}")
    public ResponseEntity<?> deleteStory(@PathVariable Long id) {
        try {
            storyTellingService.deleteStory(id);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Story deleted successfully").build(), HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to delete story").build(), HttpStatus.BAD_REQUEST);
        }
    }

    @DeleteMapping("/story-telling/{id}/images")
    public ResponseEntity<?> deleteStoryImages(@PathVariable Long id) {
        try {
            storyTellingService.deleteStoryImage(id);
            return new ResponseEntity<>(AppResponse.builder().type("success").message("Story images deleted successfully").build(), HttpStatus.OK);
        } catch (NoSuchElementException e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
        } catch (Exception e) {
            return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to delete story images").build(), HttpStatus.BAD_REQUEST);
        }
    }
}