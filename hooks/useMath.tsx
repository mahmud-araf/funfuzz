"use client";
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

    return { getMath };
};

export default useMath;
