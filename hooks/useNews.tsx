"use client";
import { News } from '@/types/News_Type';

const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useNews = () => {
    const getLatestNews = async () => {
        try {
            const res = await fetch(`${ENDPOINT}/news/latest`,
                {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                        "ngrok-skip-browser-warning": "true",
                    },
                }
            );
            if (!res.ok) {
                throw new Error('Failed to fetch latest news');
            }
            const data = await res.json();
            if (!data || data.length === 0) {
                return { message: 'No news found' };
            }
            return data;
        } catch (error) {
            console.error("Error in getLatestNews:", error);
            throw error;
        }
    };

    return { getLatestNews };
};

export default useNews;
