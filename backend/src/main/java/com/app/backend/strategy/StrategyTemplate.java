package com.app.backend.strategy;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Component;

@Component
public abstract class StrategyTemplate<T,P,R extends JpaRepository<T, Long>> {

    private Logger logger = LoggerFactory.getLogger("Strategy Logger");
    
    protected R repository;

    @Autowired
    protected ModelMapper modelMapper;

    // Template method that defines the skeleton of algorithm
    public final List<P> executeStrategy() {
        validateRepository();
        logger.info("executeStrategy: " + getLevel());
        List<T> data = getData();
        List<P> processed = processData(data);
        return processed;
    }

    // Abstract methods that must be implemented by subclasses
    protected abstract List<T> getData();
    protected abstract String getLevel();

    // Hook method that can be overridden by subclasses
    protected abstract List<P> processData(List<T> data);

    // Final method that shouldn't be overridden
    private final void validateRepository() {
        if (repository == null) {
            throw new IllegalStateException("Repository not initialized");
        }
    }
} 