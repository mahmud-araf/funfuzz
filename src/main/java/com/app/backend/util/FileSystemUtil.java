package com.app.backend.util;

import java.io.File;
import java.io.IOException;

import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class FileSystemUtil {

    public void store(String directory, MultipartFile file, String filename) throws IOException {
        String currentDir = System.getProperty("user.dir");
        
        // Ensure we're using the backend directory
        File backendDir = new File(currentDir, "backend");
        if (!backendDir.exists()) {
            backendDir = new File(currentDir); // If already in backend directory
        }
        
        File uploadDir = new File(backendDir, directory);
        if (!uploadDir.exists()) {
            if (!uploadDir.mkdirs()) {
                throw new IOException("Failed to create upload directory");
            }
        }

        File destFile = new File(uploadDir, filename);
        file.transferTo(destFile);
    }

    public void delete(String path) throws IOException {
        String currentDir = System.getProperty("user.dir");
        
        // Ensure we're using the backend directory
        File backendDir = new File(currentDir, "backend");
        if (!backendDir.exists()) {
            backendDir = new File(currentDir); // If already in backend directory
        }
        
        File file = new File(backendDir, path);
        if (file.exists()) {
            if (!file.delete()) {
                throw new IOException("Failed to delete file: " + path);
            }
        }
    }
}
