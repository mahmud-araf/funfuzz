package com.app.backend.util;

import java.io.File;
import java.io.IOException;

import org.springframework.stereotype.Component;
import org.springframework.web.multipart.MultipartFile;

@Component
public class FileSystemUtil {

    public void store(String directory, MultipartFile file, String filename) throws IOException {
        
        String currentDir = System.getProperty("user.dir");

        
        File uploadDir = new File(currentDir, directory);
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
        File file = new File(currentDir, path);
        if (file.exists()) {
            if (!file.delete()) {
                throw new IOException("Failed to delete file: " + path);
            }
        }
    }
    
}
