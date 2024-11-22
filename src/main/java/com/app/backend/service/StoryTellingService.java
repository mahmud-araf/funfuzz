package com.app.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.StoryRequest;
import com.app.backend.dto.response.StoryTellingResponse;
import com.app.backend.model.Story;
import com.app.backend.repository.StoryTellingRepository;

import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

@Service
public class StoryTellingService {

    @Autowired
    private StoryTellingRepository storyTellingRepository;

    public void createStory(StoryRequest storyRequest) {
        Story story = new Story();
        story.setTitle(storyRequest.getTitle());
        story.setContent(storyRequest.getContent());
        story.setAuthor(storyRequest.getAuthor());
        storyTellingRepository.save(story);
    }

    public StoryTellingResponse getStory(Long id) {
        Story story = storyTellingRepository.findById(id).orElseThrow(NoSuchElementException::new);
        return new StoryTellingResponse(story.getId(), story.getTitle(), story.getContent(), story.getAuthor());
    }

    public List<StoryTellingResponse> getAllStories() {
        return storyTellingRepository.findAll().stream()
                .map(story -> new StoryTellingResponse(story.getId(), story.getTitle(), story.getContent(), story.getAuthor()))
                .collect(Collectors.toList());
    }

    public void deleteStory(Long id) {
        storyTellingRepository.deleteById(id);
    }
}