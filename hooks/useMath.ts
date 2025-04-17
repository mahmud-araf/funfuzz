"use client";
import { MathQuiz_Request } from "@/types/Math_Type";

const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useMath = () => {
    const getMath = async (type: string) => {
        try {
            const res = await fetch(`${ENDPOINT}/math-quiz/${type}`,{
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    "ngrok-skip-browser-warning": "true",
                },
            });
            if (!res.ok) {
                throw new Error(`Failed to fetch math quiz for type: ${type}`);
            }
            const data = await res.json();
            if (!data || data.length === 0) {
                return { message: `No Math quizzes found for the type: ${type}` };
            }
            return data;
        } catch (error) {
            console.error("Error in getMath:", error);
            throw error;
        }
    };

    const createMath = async (mathQuery: MathQuiz_Request) => {
        const res = await fetch(`${ENDPOINT}/math-quiz`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "ngrok-skip-browser-warning": "true",
            },
            body: JSON.stringify(mathQuery),
        });

        const data = await res.json();
        return data;

    };

    const updateMath = async (id: number, mathQuery: MathQuiz_Request) => {
       
        const res = await fetch(`${ENDPOINT}/math-quiz/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                "ngrok-skip-browser-warning": "true",
            },
            body: JSON.stringify(mathQuery),
        });
        
        const data = await res.json();
        return data;
      
    };

    const deleteMath = async (id: number) => {
        try {
            const res = await fetch(`${ENDPOINT}/math-quiz/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    "ngrok-skip-browser-warning": "true",
                }
            });
            if (!res.ok) {
                throw new Error('Failed to delete math quiz');
            }
            const data = await res.json();
            return data;
        } catch (error) {
            console.error("Error in deleteMath:", error);
            throw error;
        }
    };

    return { getMath, createMath, updateMath, deleteMath };
};

export default useMath;
