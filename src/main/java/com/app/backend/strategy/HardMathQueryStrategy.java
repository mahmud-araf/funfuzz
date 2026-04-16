package com.app.backend.strategy;

import java.util.List;
import org.springframework.stereotype.Component;
import com.app.backend.model.MathQuery;

@Component
public class HardMathQueryStrategy extends MathQueryStrategy {
    
    @Override
    public List<MathQuery> getData() {
        return repository.findByType("hard");
    }

    @Override
    public String getLevel() {
        return "hard";
    }
} 