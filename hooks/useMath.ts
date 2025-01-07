"use client";
import { MathQuiz_Create } from "@/types/Math_Type";

const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

const useMath = () => {
    const getMath = async (type: string) => {
        try {
            const res = await fetch(`${ENDPOINT}/math-quiz/${type}`);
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

    const createMath = async (mathQuery: MathQuiz_Create) => {
        try {
            const res = await fetch(`${ENDPOINT}/math-quiz`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(mathQuery),
            });
            if (!res.ok) {
                throw new Error('Failed to create math quiz');
            }
            const data = await res.json();
            return data;
        } catch (error) {
            console.error("Error in createMath:", error);
            throw error;
        }
    };

    const deleteMath = async (id: number) => {
        try {
            const res = await fetch(`${ENDPOINT}/math-quiz/${id}`, {
                method: 'DELETE',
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

    return { getMath, createMath, deleteMath };
};

export default useMath;
