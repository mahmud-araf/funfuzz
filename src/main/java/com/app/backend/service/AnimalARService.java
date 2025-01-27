package com.app.backend.service;

import java.io.IOException;
import java.util.List;
import java.util.NoSuchElementException;
import java.util.stream.Collectors;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;

import com.app.backend.dto.response.AnimalARResponse;
import com.app.backend.model.AnimalAR;
import com.app.backend.repo.AnimalARRepository;
import com.app.backend.util.FileSystemUtil;


import com.app.backend.observer.NewsNotifier;
@Service
public class AnimalARService implements BasicService {
    

    @Autowired
    private AnimalARRepository animalARRepository;

    @Autowired
    private FileSystemUtil fileSystemUtil;

    @Autowired
    private ModelMapper modelMapper;

    private final NewsNotifier newsNotifier;

    public AnimalARService(NewsNotifier newsNotifier) {
        this.newsNotifier = newsNotifier;
    }   

    private final String ModelDIR = "ar_models";
    private final String ModelExtension = ".glb";

    @SuppressWarnings("null")
    @CacheEvict(value = "animal-ars", allEntries = true)
    public void createAnimalAR(String name, MultipartFile file ) throws IllegalStateException, IOException
    {
        if(file == null || file.getOriginalFilename() == null || !file.getOriginalFilename().endsWith(ModelExtension)) {
            throw new IllegalStateException("File type should be " + ModelExtension);
        }

        String fileName = name+ModelExtension;

        fileSystemUtil.store(ModelDIR, file, fileName);

        String url = ModelDIR + "/" + fileName;

        AnimalAR  animalAR = new AnimalAR();
        animalAR.setName(name);
        animalAR.setModelURL(url);

        animalARRepository.save(animalAR);

        newsNotifier.onNewContent(name, "AnimalAR");
    }

    @SuppressWarnings("null")
    @CacheEvict(value = "animal-ars", key = "'all'")
    public void updateAnimalAR(Long id, String name, MultipartFile file) throws NoSuchElementException, IOException
    {
        AnimalAR animalAR = animalARRepository.findById(id).orElseThrow(() -> new NoSuchElementException("AnimalAR with id " + id + " does not exist"));

        if(name != null) {
            animalAR.setName(name);
        }

        if(file != null) {
            if(file.getOriginalFilename() == null || !file.getOriginalFilename().endsWith(ModelExtension)) {
                throw new IllegalStateException("File type should be " + ModelExtension);
            }

            String fileName = animalAR.getName() + ModelExtension;
            fileSystemUtil.delete(animalAR.getModelURL());
            fileSystemUtil.store(ModelDIR, file, fileName);
            String url = ModelDIR + "/" + fileName;
            animalAR.setModelURL(url);
        }

        animalARRepository.save(animalAR);
    }

    @Cacheable(value = "animal-ars", key = "#id")
    public AnimalARResponse getAnimalAR(Long id) throws NoSuchElementException
    {
        AnimalAR animalAR = animalARRepository.findById(id).orElseThrow(() -> new NoSuchElementException("AnimalAR with id " + id + " does not exist"));

        return modelMapper.map(animalAR, AnimalARResponse.class);  
    }

    @Cacheable(value = "animal-ars", key = "'all'")
    public List<AnimalARResponse> getAllAnimalARs() throws IllegalStateException
    {
        List<AnimalAR> animalARs = animalARRepository.findAll();

        if(animalARs.isEmpty()) {
            throw new IllegalStateException("No AnimalARs found");
        }

        return animalARs.stream().map(animalAR -> modelMapper.map(animalAR, AnimalARResponse.class)).collect(Collectors.toList());
    }

    @CacheEvict(value = "animal-ars", key = "#id")
    public void deleteAnimalAR(Long id) throws IOException, NoSuchElementException
    {
        AnimalAR animalAR = animalARRepository.findById(id).orElseThrow(() -> new NoSuchElementException("AnimalAR with id " + id + " does not exist"));

        fileSystemUtil.delete(animalAR.getModelURL());

        animalARRepository.deleteById(id);
    }
}
