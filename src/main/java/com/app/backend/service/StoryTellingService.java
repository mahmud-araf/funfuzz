package com.app.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.StoryRequest;

import com.app.backend.model.Story;
import com.app.backend.repo.StoryRepository;





@Service
public class StoryTellingService {

    @Autowired
    private StoryRepository storyTellingRepository;

    public void createStory(StoryRequest storyRequest) {
        Story story = new Story();
        story.setTitle(storyRequest.getTitle());
        story.setContent(storyRequest.getContent());
        storyTellingRepository.save(story);
    }

    // public StoryResponse getStory(Long id) {
    //     Story story = storyTellingRepository.findById(id).orElseThrow(NoSuchElementException::new);
    //     return new StoryResponse(story.getId(), story.getTitle(), story.getContent(),story.getVideo_url()));
    // }

    // public List<StoryResponse> getAllStories() {
    //     return storyRepository.findAll().stream()
    //             .map(story -> new StoryResponse(story.getId(), story.getTitle(), story.getContent()))
    //             .collect(Collectors.toList());
    // }

    public void deleteStory(Long id) {
        storyTellingRepository.deleteById(id);
    }
}