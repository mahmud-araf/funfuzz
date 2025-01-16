package com.app.backend.service;

import java.util.List;
import java.util.NoSuchElementException;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.app.backend.dto.request.StoryImagesRequest;
import com.app.backend.dto.request.StoryRequest;
import com.app.backend.dto.response.StoryResponse;
import com.app.backend.model.Story;
import com.app.backend.model.StoryImage;
import com.app.backend.model.User;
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

    @CacheEvict(value = "stories", allEntries = true)
    public StoryResponse createStory(StoryRequest storyRequest) {
        Story story  = modelMapper.map(storyRequest, Story.class);  
        story = storyRepository.save(story);

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            User user = (User) authentication.getPrincipal();
            story.setUser(user);
        }
        
        story = storyRepository.save(story);

        return modelMapper.map(story, StoryResponse.class);
    }

    @CacheEvict(value = "stories", allEntries = true)
    public void updateImagesToStory(Long storyId, StoryImagesRequest storyImagesRequest) throws NoSuchElementException {
        Story story = storyRepository.findById(storyId).orElseThrow(()-> new NoSuchElementException("Story with"+storyId+"does not exist") );
        List<StoryImage> storyImages = storyImagesRequest.getImage_urls().stream().map(imageUrl -> {
            StoryImage storyImage = new StoryImage();
            storyImage.setImage_url(imageUrl);
            storyImage.setStory(story);
            return storyImage;
        }).toList();
        story.getImages().addAll(storyImages);
        storyRepository.save(story);
    }

    @CacheEvict(value = "stories", allEntries = true)
    public void updateAudioToStory(Long storyId, String audioUrl) throws NoSuchElementException {
        Story story = storyRepository.findById(storyId).orElseThrow(()-> new NoSuchElementException("Story with"+storyId+"does not exist") );
        story.setAudio_url(audioUrl);
        storyRepository.save(story);
    }

    @CacheEvict(value = "stories", allEntries = true)
    public void updateVideoToStory(Long storyId, String videoUrl) throws NoSuchElementException {
        Story story = storyRepository.findById(storyId).orElseThrow(()-> new NoSuchElementException("Story with"+storyId+"does not exist") );
        story.setVideo_url(videoUrl);
        storyRepository.save(story);
    }

    @CacheEvict(value = "stories", allEntries = true)
    public void updatePdfToStory(Long storyId, String pdfUrl) throws NoSuchElementException {
        Story story = storyRepository.findById(storyId).orElseThrow(()-> new NoSuchElementException("Story with"+storyId+"does not exist") );
        story.setPdf_url(pdfUrl);
        storyRepository.save(story);
    }

    @Cacheable(value = "stories", key = "#id")
    public StoryResponse getStory(Long id) {
        Story story = storyRepository.findById(id).orElseThrow(()-> new NoSuchElementException("Story with"+id+"does not exist") );
        StoryResponse storyResponse = modelMapper.map(story, StoryResponse.class);  
        return storyResponse;
    }

    @Cacheable(value = "stories", key = "'all'")
    public List<StoryResponse> getAllStories() {
        List<Story> stories = storyRepository.findAll();
        List<StoryResponse> storyResponses = stories.stream().map(story -> modelMapper.map(story, StoryResponse.class)).toList();
        return storyResponses;
    }

    @Transactional(readOnly = true)
    public List<StoryResponse> getStoriesByUser() throws NoSuchElementException {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = null;
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            user = (User) authentication.getPrincipal();
        }

        if (user == null) {
            throw new NoSuchElementException("User not authenticated");
        }
    
        List<Story> stories = storyRepository.findByUserId(user.getId());
        List<StoryResponse> storyResponses = stories.stream()
            .map(story -> modelMapper.map(story, StoryResponse.class))
            .toList();
        return storyResponses;
    }

    @Transactional
    @CacheEvict(value = "stories", allEntries = true)
    public void deleteStory(Long id) {
        storyRepository.deleteById(id);
    }

    @CacheEvict(value = "stories", allEntries = true)
    public void deleteStoryImage(Long storyId) {
        Story story = storyRepository.findById(storyId).orElseThrow(()-> new NoSuchElementException("Story with"+storyId+"does not exist") );
        story.setImages(null);
        storyRepository.save(story);
    }
}