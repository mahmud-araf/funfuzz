package com.app.backend.strategy;

import java.util.List;
import org.springframework.stereotype.Component;
import com.app.backend.model.MathQuery;

@Component
public class EasyMathQueryStrategy extends MathQueryStrategy {
    
    @Override
    public List<MathQuery> getData() {
        return repository.findByType("easy");
    }

    @Override
    public String getLevel() {
        return "easy";
    }

} 