package com.app.backend.service;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.NoSuchElementException;
import java.lang.IllegalStateException;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.WordRequest;
import com.app.backend.dto.response.WordResponse;
import com.app.backend.model.Word;
import com.app.backend.repo.WordRepository;
import java.util.stream.Collectors;
import com.app.backend.strategy.WordPracticeStrategy;
import com.app.backend.strategy.EasyWordPracticeStrategy;
import com.app.backend.strategy.MediumWordPracticeStrategy;
import com.app.backend.strategy.HardWordPracticeStrategy;
import com.app.backend.observer.NewsNotifier;

@Service
public class WorkPracticeService implements BasicService {

    private final Map<String, WordPracticeStrategy> strategies = new HashMap<>();

    private final NewsNotifier newsNotifier;

    @Autowired
    private WordRepository wordRepository;

    @Autowired
    private ModelMapper modelMapper;

    public WorkPracticeService(EasyWordPracticeStrategy easyStrategy, MediumWordPracticeStrategy mediumStrategy, HardWordPracticeStrategy hardStrategy, NewsNotifier newsNotifier) {
        strategies.put(easyStrategy.getLevel(), easyStrategy);
        strategies.put(mediumStrategy.getLevel(), mediumStrategy);
        strategies.put(hardStrategy.getLevel(), hardStrategy);
        this.newsNotifier = newsNotifier;
    }

    @Cacheable(value = "words", key = "#difficulty")
    public List<WordResponse> getWordsByDifficulty(String difficulty) {
        WordPracticeStrategy strategy = strategies.get(difficulty);
        if (strategy == null) {
            throw new IllegalArgumentException("Invalid difficulty level: " + difficulty);
        }
        return strategy.executeStrategy();
    }

    @CacheEvict(value = "words", allEntries = true)
    public void addWord(WordRequest wordRequest) throws IllegalStateException {
        if(wordRepository.existsByWord(wordRequest.getWord())) {
            throw new IllegalStateException("Word already exists");
        }
        if(wordRequest.getWord().isEmpty() || wordRequest.getType().isEmpty()) {
            throw new IllegalStateException("Word and Type cannot be empty");
        }
        Word word = modelMapper.map(wordRequest, Word.class);
        wordRepository.save(word);
        newsNotifier.onNewContent(word.getWord(), "Word Practice");
    }

    @Cacheable(value = "words", key = "#type")
    public List<WordResponse> getWords(String type) throws NoSuchElementException {
        if(type.equals("all")) {
            List<Word> words = wordRepository.findAll();
            return words.stream()
                .map(word -> modelMapper.map(word, WordResponse.class))
                .collect(Collectors.toList());
        } else {
            return getWordsByDifficulty(type);
        }
    }

    @CacheEvict(value = "words", allEntries = true)
    public void updateWord(Long id, WordRequest wordRequest) throws NoSuchElementException, IllegalStateException {
        if(!wordRepository.existsById(id)) {
            throw new NoSuchElementException("Word not found");
        }
        if(wordRequest.getWord().isEmpty() || wordRequest.getType().isEmpty()) {
            throw new IllegalStateException("Word and Type cannot be empty");
        }
        Word word = modelMapper.map(wordRequest, Word.class);
        word.setId(id);
        wordRepository.save(word);
    }

    @CacheEvict(value = "words", allEntries = true)
    public void deleteWord(Long id) throws NoSuchElementException {
        if(!wordRepository.existsById(id)) {
            throw new NoSuchElementException("Word not found");
        }
        wordRepository.deleteById(id);
    }
}
