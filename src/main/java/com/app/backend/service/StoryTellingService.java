package com.app.backend.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.StoryRequest;
import com.app.backend.dto.response.StoryResponse;
import com.app.backend.model.Story;
import com.app.backend.repo.StoryRepository;

@Service
public class StoryTellingService implements BasicService {

    @Autowired
    private StoryRepository storyRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public String getServiceName() {
        return "StoryTelling";
    }

    public void createStory(StoryRequest storyRequest) {
        Story story  = modelMapper.map(storyRequest, Story.class);  
        storyRepository.save(story);
    }

    public StoryResponse getStory(Long id) {
        Story story = storyRepository.findById(id).orElseThrow(()-> new NoSuchElementException("Story with"+id+"does not exist") );

        StoryResponse storyResponse = modelMapper.map(story, StoryResponse.class);  
        return storyResponse;

    }

    public List<StoryResponse> getAllStories() {
        List<Story> stories = storyRepository.findAll();

        List<StoryResponse> storyResponses = stories.stream().map(story -> modelMapper.map(story, StoryResponse.class)).toList();
        return storyResponses;
    }


    public void deleteStory(Long id) {
        storyRepository.deleteById(id);
    }
}