package com.app.backend.repo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.app.backend.model.ResetPasswordCode;


@Repository
public interface ResetPasswordCodeRepository extends JpaRepository<ResetPasswordCode, String> {
    
}
