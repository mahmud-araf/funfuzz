package com.app.backend.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.app.backend.model.MathQuery;

public interface MathQueryRepository extends JpaRepository<MathQuery,Long> {
    
}
