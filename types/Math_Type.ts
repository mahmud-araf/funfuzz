export type MathQuiz_Details = {
    query: string;
    answer: string;
    type: string;
    options: string[];
}

export type MathQuiz_Create = {
    type: string;
    question: string;
    answer: string;
}