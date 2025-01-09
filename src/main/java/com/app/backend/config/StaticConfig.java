package com.app.backend.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import org.springframework.lang.NonNull;

@Configuration
public class StaticConfig implements WebMvcConfigurer {

    @Override
    public void addResourceHandlers(@NonNull ResourceHandlerRegistry registry) {
        registry.addResourceHandler("api/v1/ar_models/**")
                .addResourceLocations("file:backend/ar_models/"); 
        
        registry.addResourceHandler("/api/v1/profile_pics/**")
                .addResourceLocations("file:backend/profile_pics/");
    }
}