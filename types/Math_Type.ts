export type MathQuiz_Details = {
    id: number;
    query: string;
    answer: string;
    type: string;
    options: string[];
}

export type MathQuiz_Request = {
    type: string;
    query: string;
    answer: string;
}