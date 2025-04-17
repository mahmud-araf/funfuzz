"use client";
import { Story_Request, Story_Response, StoryImages_Request } from "@/types/Story_Type";

const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useStory = () => {
    const createStory = async (storyRequest: Story_Request): Promise<Story_Response> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
                body: JSON.stringify(storyRequest),
            });
            if (!res.ok) {
                throw new Error('Failed to create story');
            }
            return await res.json();
        } catch (error) {
            console.error("Error in createStory:", error);
            throw error;
        }
    };

    const getStory = async (id: number): Promise<Story_Response> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch story with id: ${id}`);
            }
            return await res.json();
        } catch (error) {
            console.error("Error in getStory:", error);
            throw error;
        }
    };

    const getAllStories = async (): Promise<Story_Response[]> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/all`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
            });
            
            if (!res.ok) {
                throw new Error('Failed to fetch stories');
            }
            return await res.json();
        } catch (error) {
            console.error("Error in getAllStories:", error);
            throw error;
        }
    };

    const getUserStories = async (): Promise<Story_Response[]> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/user`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
            });
            if (!res.ok) {
                throw new Error('Failed to fetch user stories');
            }
            return await res.json();
        } catch (error) {
            console.error("Error in getUserStories:", error);
            throw error;
        }
    };

    const updateStoryImages = async (id: number, images: StoryImages_Request): Promise<void> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}/images`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
                body: JSON.stringify(images),
            });
            if (!res.ok) {
                throw new Error('Failed to update story images');
            }
        } catch (error) {
            console.error("Error in updateStoryImages:", error);
            throw error;
        }
    };

    const updateStoryAudio = async (id: number, audioUrl: string): Promise<void> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}/audio`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
                body: JSON.stringify({url: audioUrl}),
            });
            if (!res.ok) {
                throw new Error('Failed to update story audio');
            }
        } catch (error) {
            console.error("Error in updateStoryAudio:", error);
            throw error;
        }
    };

    const updateStoryPdf = async (id: number, pdfUrl: string): Promise<void> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}/pdf`, {    
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
                body: JSON.stringify({url: pdfUrl}),
            });
            if (!res.ok) {
                throw new Error('Failed to update story PDF');
            }
        } catch (error) {
            console.error("Error in updateStoryPdf:", error);
            throw error;
        }
    };

    const updateStoryVideo = async (id: number, videoUrl: string): Promise<void> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}/video`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
                body: JSON.stringify({url: videoUrl}),
            });
            if (!res.ok) {
                throw new Error('Failed to update story video');
            }
        } catch (error) {
            console.error("Error in updateStoryVideo:", error);
            throw error;
        }
    };

    const deleteStory = async (id: number): Promise<void> => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${ENDPOINT}/story-telling/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
            });
            if (!res.ok) {
                throw new Error('Failed to delete story');
            }
        } catch (error) {
            console.error("Error in deleteStory:", error);
            throw error;
        }
    };

    return {
        createStory,
        getStory,
        getAllStories,
        getUserStories,
        updateStoryImages,
        updateStoryAudio,
        updateStoryPdf,
        updateStoryVideo,
        deleteStory
    };
};

export default useStory; 