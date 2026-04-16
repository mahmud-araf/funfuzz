package com.app.backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.app.backend.model.AnimalAR;

@Repository
public interface AnimalARRepository extends JpaRepository<AnimalAR,Long> {
    
}
