package com.app.backend.service;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.app.backend.dto.request.MathQueryRequest;
import com.app.backend.model.MathQuery;
import com.app.backend.repo.MathQueryRepository;


@Service
public class MathQueryService {

    @Autowired 
    private MathQueryRepository mathQueryRepository;

    @Autowired
    private ModelMapper modelMapper;


    public void createMathQuery(MathQueryRequest mathQueryRequest) throws Exception {
        MathQuery mathQuery = modelMapper.map(mathQueryRequest, MathQuery.class);
        mathQueryRepository.save(mathQuery);
    }


    
}
