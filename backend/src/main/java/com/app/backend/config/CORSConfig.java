package com.app.backend.config;


import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Configuration;
import org.springframework.lang.NonNull;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;

import java.util.Arrays;
import java.util.List;

@Configuration
public class CORSConfig implements CorsConfigurationSource {

    @Value("${application.security.cors.allowed-origins:*}")
    private String allowedOrigins;

    @Override
    public CorsConfiguration getCorsConfiguration(@NonNull HttpServletRequest request) {
        CorsConfiguration config = new CorsConfiguration();
        
        if (allowedOrigins.equals("*")) {
            config.addAllowedOrigin("*");
        } else {
            List<String> origins = Arrays.asList(allowedOrigins.split(","));
            config.setAllowedOrigins(origins);
        }
        
        config.addAllowedMethod("*");
        config.addAllowedHeader("*");
        return config;
    }

}
