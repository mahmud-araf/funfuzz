package com.app.backend.observer;

import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import com.app.backend.model.News;
import com.app.backend.repo.NewsRepository;

@Component
public class NewsNotifier implements NewsSubject {
    
    @Autowired
    private NewsRepository newsRepository;

    @Override
    public void onNewContent(String content, String type) {
        News news = News.builder()
                .content(content)
                .type(type)
                .createdAt(LocalDateTime.now())
                .build();
        newsRepository.save(news);
    }
} 