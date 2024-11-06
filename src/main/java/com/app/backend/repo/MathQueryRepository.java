package com.app.backend.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.app.backend.model.MathQuery;

@Repository
public interface MathQueryRepository extends JpaRepository<MathQuery,Long> {

    List<MathQuery> findByType(String type);
    
}
