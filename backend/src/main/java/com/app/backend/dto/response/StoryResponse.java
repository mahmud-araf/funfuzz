package com.app.backend.dto.response;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class StoryResponse {
    private Long id;
    private String title;
    private String content;
    private String pdf_url;
    private String video_url;
    private String audio_url;
    private List<StoryImageResponse> images;
}