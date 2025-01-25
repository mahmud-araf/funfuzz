package com.app.backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.app.backend.model.News;

import java.util.List;

public interface NewsRepository extends JpaRepository<News, Long> {
  
  @Query("SELECT n FROM News n ORDER BY n.createdAt DESC LIMIT 10")
  List<News> findLatest10News();
} 