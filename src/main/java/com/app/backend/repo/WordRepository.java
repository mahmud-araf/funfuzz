package com.app.backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.backend.model.Word;

import java.util.List;
public interface WordRepository extends JpaRepository<Word, Long> {

    List<Word> findByType(String type);

    boolean existsByWord(String word);

    
}
