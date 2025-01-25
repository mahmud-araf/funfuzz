package com.app.backend.service;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.app.backend.model.News;
import com.app.backend.repo.NewsRepository;

@Service
public class NewsService implements BasicService {
    
    @Autowired
    private NewsRepository newsRepository;

    @Override
    public String getServiceName() {
        return "News";
    }

    public List<News> getLatestNews() {
        return newsRepository.findLatest10News();
    }
} 