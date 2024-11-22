package com.app.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StoryTellingResponse {
    private Long id;
    private String title;
    private String content;
    private String pdf_url;
    private String video_url;
}