package com.app.backend.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.NoSuchElementException;

import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.app.backend.dto.request.UserUpdateRequest;
import com.app.backend.dto.response.AppResponse;
import com.app.backend.dto.response.UserResponse;
import com.app.backend.model.User;
import com.app.backend.repo.UserRepository;
import com.app.backend.util.FileSystemUtil;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService implements BasicService {

    @Autowired
    private  UserRepository userRepository;

    @Autowired
    private ModelMapper modelMapper;

    @Autowired
    private FileSystemUtil fileSystemUtil;

    private final String ProfilePicDIR = "profile_pics";
    private final String[] ProfilePicExtension = {".jpg", ".jpeg", ".png"};

    @Override
    public String getServiceName() {
        return "User";
    }

    @Cacheable("user-all")
    public List<UserResponse> getAllUsers() 
    {
        List<User> users = userRepository.findAll();

        List<UserResponse>userResponses = new ArrayList<>();

        for (User user : users) {
            UserResponse userResponse = modelMapper.map(user, UserResponse.class);
            userResponses.add(userResponse);
        }

        return userResponses;
    }

    @SuppressWarnings("null")
    public void setProfilePic(Long id, MultipartFile file) throws NoSuchElementException, IOException, IllegalStateException{

        User user = userRepository.findById(id).orElseThrow(() -> new NoSuchElementException("User with id " + id + " does not exist"));

        if(file!=null)
        {
            if(!file.getOriginalFilename().endsWith(ProfilePicExtension[0]) && !file.getOriginalFilename().endsWith(ProfilePicExtension[1]) && !file.getOriginalFilename().endsWith(ProfilePicExtension[2])) {
                throw new IllegalStateException("File type should be " + ProfilePicExtension[0] + " or " + ProfilePicExtension[1] + " or " + ProfilePicExtension[2]);
            }
    
            String fileName = user.getId().toString()+"_dp";
    
            if(file.getOriginalFilename().endsWith(ProfilePicExtension[0])) {
                fileName += ProfilePicExtension[0];
            } else if(file.getOriginalFilename().endsWith(ProfilePicExtension[1])) {
                fileName += ProfilePicExtension[1];
            } else {
                fileName += ProfilePicExtension[2];
            }

            if(user.getDpURL() != null) {
                fileSystemUtil.delete(user.getDpURL());
            }
    
            fileSystemUtil.store(ProfilePicDIR, file, fileName);
            String url = ProfilePicDIR + "/" + fileName;
            user.setDpURL(url);
        }
        userRepository.save(user);
    }

    public UserResponse getCurrentUser() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            User user = (User) authentication.getPrincipal();
            return modelMapper.map(user, UserResponse.class);
        }
        return null;
    }

    public void updateUser(UserUpdateRequest userUpdateRequest) throws NoSuchElementException {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication != null && authentication.getPrincipal() instanceof User) {
            User user = (User) authentication.getPrincipal();
            user.setName(userUpdateRequest.getName());
            user.setPhone(userUpdateRequest.getPhone());
            user.setAddress(userUpdateRequest.getAddress());
            userRepository.save(user);
        }
        else{
            throw new NoSuchElementException("User not found");
        }
    }

    @CacheEvict(value = "user-all", allEntries = true)
    public AppResponse toggleBan(Long userId) throws NoSuchElementException {
        User user = userRepository.findById(userId).orElseThrow(() -> new NoSuchElementException("User with id " + userId + " does not exist"));
        user.setBanned(!user.isBanned());
        userRepository.save(user);

        if(user.isBanned())
        {
            return AppResponse.builder().type("success").message("User banned successfully").build();
        }
        else
        {
            return AppResponse.builder().type("success").message("User unbanned successfully").build();
        }
    }
}

