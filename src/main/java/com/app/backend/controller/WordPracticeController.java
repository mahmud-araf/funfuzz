package com.app.backend.controller;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.app.backend.dto.request.WordRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.service.SimpleServiceFactory;
import com.app.backend.service.WorkPracticeService;

import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.RequestParam;

import java.util.NoSuchElementException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "Word Practice", description = "Word Practice API")
@RequestMapping("/api/v1")
public class WordPracticeController {

   private final WorkPracticeService workPracticeService;

   public WordPracticeController(SimpleServiceFactory simpleServiceFactory)
   {
    this.workPracticeService = (WorkPracticeService) simpleServiceFactory.getService("WorkPractice");
   }


   @PostMapping("/word-practice")
   public ResponseEntity<?> addWord(@RequestBody WordRequest wordRequest)
   {
    try
    {
        workPracticeService.addWord(wordRequest);
        return new ResponseEntity<>(AppResponse.builder().type("success").message("Word added successfully").build(), HttpStatus.CREATED);
    }
    catch(IllegalStateException e)
    {
        return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.BAD_REQUEST);
    }
   }

   @PutMapping("/word-practice/{id}")
   public ResponseEntity<?> updateWord(@PathVariable Long id, @RequestBody WordRequest wordRequest)
   {
    try
    {
        workPracticeService.updateWord(id, wordRequest);
        return new ResponseEntity<>(AppResponse.builder().type("success").message("Word updated successfully").build(), HttpStatus.OK);
    }
    catch(NoSuchElementException e)
    {
        return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
    }
    catch(IllegalStateException e)
    {
        return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.BAD_REQUEST);
    }
   }    


   @GetMapping("/word-practice")
   public ResponseEntity<?> getWords(@RequestParam String type)
   {
     try
     {
        return ResponseEntity.ok(workPracticeService.getWords(type));
     }
     catch(NoSuchElementException e)
     {
        return new ResponseEntity<>(AppResponse.builder().type("error").message(e.getMessage()).build(), HttpStatus.NOT_FOUND);
     }
   }

   @DeleteMapping("/word-practice/{id}")
   public ResponseEntity<?> deleteWord(@PathVariable Long id)
   {
    try
    {
        workPracticeService.deleteWord(id);
        return new ResponseEntity<>(AppResponse.builder().type("success").message("Word deleted successfully").build(), HttpStatus.OK);
    }
    catch(NoSuchElementException e)
    {
        return new ResponseEntity<>(AppResponse.builder().type("error").message("Failed to delete word").build(), HttpStatus.BAD_REQUEST);
    }
   }    




   
    
}

