package com.app.backend.service;

import java.util.List;
import java.util.NoSuchElementException;
import java.lang.IllegalStateException;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.WordRequest;
import com.app.backend.dto.response.WordResponse;
import com.app.backend.model.Word;
import com.app.backend.repo.WordRepository;
import java.util.stream.Collectors;

@Service
public class WorkPracticeService implements BasicService {

    @Override
    public String getServiceName() {
        return "WorkPractice";
    }

    @Autowired
    private WordRepository wordRepository;

    @Autowired
    private ModelMapper modelMapper;


    public void addWord(WordRequest wordRequest) throws IllegalStateException
    {
        if(wordRepository.existsByWord(wordRequest.getWord()))
        {
            throw new IllegalStateException("Word already exists");
        }
        if(wordRequest.getWord().isEmpty() || wordRequest.getType().isEmpty())
        {
            throw new IllegalStateException("Word and Type cannot be empty");
        }
        Word word = modelMapper.map(wordRequest, Word.class);
        wordRepository.save(word);
    }


    public List<WordResponse> getWords(String type) throws NoSuchElementException
    {
        List<Word> words = null;
        if(type.equals("all"))
        {
            words = wordRepository.findAll();
        }
        else
        {
            words = wordRepository.findByType(type);
        }
        if(words.isEmpty())
        {
            throw new NoSuchElementException("No words found for type: " + type);
        }
        return words.stream().map(word -> modelMapper.map(word, WordResponse.class)).collect(Collectors.toList());
    }

    public void updateWord(Long id, WordRequest wordRequest) throws NoSuchElementException, IllegalStateException
    {
        if(!wordRepository.existsById(id))
        {
            throw new NoSuchElementException("Word not found");
        }
        if(wordRequest.getWord().isEmpty() || wordRequest.getType().isEmpty())
        {
            throw new IllegalStateException("Word and Type cannot be empty");
        }
        Word word = modelMapper.map(wordRequest, Word.class);
        word.setId(id);
        wordRepository.save(word);
    }

    public void deleteWord(Long id) throws NoSuchElementException
    {
        if(!wordRepository.existsById(id))
        {
            throw new NoSuchElementException("Word not found");
        }
        wordRepository.deleteById(id);
    }



    
    
}
