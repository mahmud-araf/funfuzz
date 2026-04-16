package com.app.backend.strategy;

import com.app.backend.model.MathQuery;
import com.app.backend.dto.response.MathQueryResponse;
import com.app.backend.repo.MathQueryRepository;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;

public abstract class MathQueryStrategy extends StrategyTemplate<MathQuery, MathQueryResponse, MathQueryRepository> {
    
    @Autowired
    public void setRepository(MathQueryRepository repository) {
        this.repository = repository;
    }

    @Override 
    protected List<MathQueryResponse> processData(List<MathQuery> data) {
        Random random = new Random();

        return data.stream().map(mathQuery -> {
            String answer = mathQuery.getAnswer();
            int answerValue = Integer.parseInt(answer);
            String[] options = new String[4];
            int correctOptionIndex = random.nextInt(4);
            ArrayList<Integer> randomValues = new ArrayList<Integer>(4);
            for (int i = 0; i < 4; i++) {
                if (i == correctOptionIndex) {
                    options[i] = String.valueOf(answerValue);
                } else {
                    int randomValue;
                    do {
                        randomValue = answerValue + random.nextInt(11) - 5; 
                    } while (randomValue == answerValue || randomValues.contains(randomValue));
                    options[i] = String.valueOf(randomValue);
                    randomValues.add(randomValue);
                }
            }
            return new MathQueryResponse(
                    mathQuery.getId(),
                    mathQuery.getQuery(),
                    answer,
                    mathQuery.getType(),
                    options);
        }).collect(Collectors.toList());
    }


} 