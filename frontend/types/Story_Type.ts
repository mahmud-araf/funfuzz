import { ReactNode } from 'react';

export interface Story_Request {
    title: string;
    content: string;
}

export interface StoryImage {
    id: number;
    image_url: string;
}

export interface Story_Response {
    id: number;
    title: string;
    content: string;
    audio_url?: string;
    pdf_url?: string;
    video_url?: string;
    images?: StoryImage[];
}

export interface StoryImages_Request {
    image_urls: string[];
}

export interface StoryType {
    name: string;
    icon: ReactNode;
}

export interface StoryData {
    title: string;
    content: string;
}

export interface StorySection {
    text: string;
    image: string;
}

// Types for video generation
export type StoryClip = {
    asset: {
        type: "audio" | "image";
        src: string;
        volume?: number;
        effect?: string;
    };
    start: number;
    length: number;
    fit?: "cover";
    transition?: {
        in?: string;
        out?: string;
    };
};

export type StoryTextClip = {
    asset: {
        type: "text";
        text: string;
        font: {
            family: string;
            size: number;
            color: string;
            weight: number;
        };
        background: {
            color: string;
            borderRadius: number;
            padding: number;
            opacity: number;
        };
        alignment: {
            vertical: string;
            horizontal: string;
        };
        height: number;
    };
    start: number;
    length: number;
    position: string;
}; 