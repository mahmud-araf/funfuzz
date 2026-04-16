package com.app.backend.strategy;

import java.util.List;
import org.springframework.stereotype.Component;
import com.app.backend.model.Word;

@Component
public class EasyWordPracticeStrategy extends WordPracticeStrategy {
    
    @Override
    public List<Word> getData() {
        return repository.findByType("easy");
    }

    @Override
    public String getLevel() {
        return "easy";
    }
} 