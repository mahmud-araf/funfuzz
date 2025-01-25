package com.app.backend.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.Map;
import java.util.HashMap;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.app.backend.dto.request.MathQueryRequest;
import com.app.backend.dto.response.MathQueryResponse;
import com.app.backend.model.MathQuery;
import com.app.backend.repo.MathQueryRepository;
import com.app.backend.strategy.MathQueryStrategy;
import com.app.backend.strategy.EasyMathQueryStrategy;
import com.app.backend.strategy.MediumMathQueryStrategy;
import com.app.backend.strategy.HardMathQueryStrategy;
import com.app.backend.observer.NewsNotifier;
@Service
public class MathQueryService implements BasicService {

    private final Map<String, MathQueryStrategy> strategies = new HashMap<>();
    private final NewsNotifier newsNotifier;

    public MathQueryService(EasyMathQueryStrategy easyStrategy, MediumMathQueryStrategy mediumStrategy,  HardMathQueryStrategy hardStrategy,
                          NewsNotifier newsNotifier) {
        strategies.put(easyStrategy.getLevel(), easyStrategy);
        strategies.put(mediumStrategy.getLevel(), mediumStrategy);
        strategies.put(hardStrategy.getLevel(), hardStrategy);
        this.newsNotifier = newsNotifier;
    }

    @Autowired
    private MathQueryRepository mathQueryRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public String getServiceName() {
        return "MathQuery";
    }

    @CacheEvict(value = "math-query", allEntries = true)
    public void createMathQuery(MathQueryRequest mathQueryRequest) throws Exception {
        MathQuery mathQuery = modelMapper.map(mathQueryRequest, MathQuery.class);
        mathQueryRepository.save(mathQuery);
        // Notify observer about new content
        newsNotifier.onNewContent(mathQuery.getQuery(), "Math Query");
    }

    @CacheEvict(value = "math-query", allEntries = true)
    public void updateMathQuery(Long id, MathQueryRequest mathQueryRequest) throws Exception {
        MathQuery mathQuery = mathQueryRepository.findById(id).orElseThrow(() -> new Exception("MathQuery with id " + id + " does not exist."));
        mathQuery.setQuery(mathQueryRequest.getQuery());
        mathQuery.setAnswer(mathQueryRequest.getAnswer());
        mathQuery.setType(mathQueryRequest.getType());
        mathQueryRepository.save(mathQuery);
    }
    
    @Cacheable(value = "math-query", key = "#type")    
    public List<MathQueryResponse> getMathQueries(String type) {
        
        if(type.equals("all"))
        {
           List<MathQuery> mathQueries = mathQueryRepository.findAll();

           Random random = new Random();

        return mathQueries.stream().map(mathQuery -> {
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
        else
        {
            List<MathQueryResponse> mathQueriesResponse = getQueriesByDifficulty(type);
            return mathQueriesResponse;
        }

        
    }

    @Transactional
    @CacheEvict(value = "math-query", allEntries = true)
    public void deleteMathQuery(Long id) throws Exception {
        if (mathQueryRepository.existsById(id)) {
            mathQueryRepository.deleteById(id);
        } else {
            throw new Exception("MathQuery with id " + id + " does not exist.");
        }
    }

    public List<MathQueryResponse>getQueriesByDifficulty(String difficulty) {
        MathQueryStrategy strategy = strategies.get(difficulty);
        if (strategy == null) {
            throw new IllegalArgumentException("Invalid difficulty level: " + difficulty);
        }
        return strategy.executeStrategy();
    }

}
