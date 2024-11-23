package com.app.backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.app.backend.model.Story;

@Repository
public interface StoryRepository extends JpaRepository<Story, Long> {
}