package com.app.backend.observer;

public interface NewsSubject {
    void onNewContent(String content, String type);
} 