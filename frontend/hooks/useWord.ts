"use client";
import { Word_Request } from "@/types/Word_Type";

const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useWord = () => {
    
    const getWords = async (type: string) => {
       const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${ENDPOINT}/word-practice?type=${type}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                }
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch words for type: ${type}`);
            }
            const data = await res.json();
            if (!data || data.length === 0) {
                return { message: `No words found for the type: ${type}` };
            }
            return data;
        } catch (error) {
            console.error("Error in getWords:", error);
            throw error;
        }
    };

    const addWord = async (wordRequest: Word_Request) => {
        const token = localStorage.getItem("token");

        const res = await fetch(`${ENDPOINT}/word-practice`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
                "ngrok-skip-browser-warning": "true",
            },
            body: JSON.stringify(wordRequest),
        });
        const data = await res.json();
        return data;
      
    };

    const updateWord = async (id: number, wordRequest: Word_Request) => {
        const token = localStorage.getItem("token");

        const res = await fetch(`${ENDPOINT}/word-practice/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `${token}`,
                "ngrok-skip-browser-warning": "true",
            },
            body: JSON.stringify(wordRequest),
        });

        const data = await res.json();
        return data;

    };

    const deleteWord = async (id: number) => {
        const token = localStorage.getItem("token");
        try {
            const res = await fetch(`${ENDPOINT}/word-practice/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `${token}`,
                    "ngrok-skip-browser-warning": "true",
                },
            });
            if (!res.ok) {
                throw new Error('Failed to delete word');
            }
            const data = await res.json();
            return data;
        } catch (error) {
            console.error("Error in deleteWord:", error);
            throw error;
        }
    };

    return { getWords, addWord, updateWord, deleteWord };
};

export default useWord;
