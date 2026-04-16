package com.app.backend.controller;

import java.util.List;
import org.springframework.web.bind.annotation.*;
import com.app.backend.model.News;
import com.app.backend.service.NewsService;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@CrossOrigin(origins = "*")
@Tag(name = "News", description = "News API")
@RequestMapping("/api/v1/news")
public class NewsController {
    
    private final NewsService newsService;

    public NewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @GetMapping("/latest")
    public List<News> getLatestNews() {
        return newsService.getLatestNews();
    }
} 