package com.app.backend.strategy;

import com.app.backend.model.Word;
import com.app.backend.repo.WordRepository;
import com.app.backend.dto.response.WordResponse;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;

public abstract class WordPracticeStrategy extends StrategyTemplate<Word, WordResponse, WordRepository> {
    
    @Autowired
    public void setRepository(WordRepository repository) {
        this.repository = repository;
    }

    @Override 
    protected List<WordResponse> processData(List<Word> data) {
        return data.stream().map(word -> modelMapper.map(word, WordResponse.class)).collect(Collectors.toList());
    }
} 