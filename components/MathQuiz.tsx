"use client";

import { useEffect, useState } from "react";
import { open_sans } from "@/lib/font";
import { useSearchParams } from "next/navigation";
import useMath from "@/hooks/useMath";
import { MathQuiz_Details } from "@/types/Math_Type";
import { useRouter } from "next/navigation";
import LoadingComponent from "./LoadingComponent";

export default function MathQuiz() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const type = searchParams.get("type"); // Get the type from the query params
    const { getMath } = useMath();

    const [questions, setQuestions] = useState<MathQuiz_Details[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showModal, setShowModal] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [correctAnswers, setCorrectAnswers] = useState(0);

    useEffect(() => {
        const storedQuestions = sessionStorage.getItem("mathQuizQuestions");

        if (storedQuestions) {
            setQuestions(JSON.parse(storedQuestions)); // Use stored questions from sessionStorage
        } else if (type) {
            // Fetch and shuffle questions if they are not in sessionStorage
            (async () => {
                const data: MathQuiz_Details[] = await getMath(type);
                const shuffled = data.sort(() => 0.5 - Math.random()); // Shuffle the questions
                const selectedQuestions = shuffled.slice(0, 5); // Pick first 5 after shuffling
                setQuestions(selectedQuestions); // Set the shuffled questions
                sessionStorage.setItem(
                    "mathQuizQuestions",
                    JSON.stringify(selectedQuestions)
                ); // Store them in sessionStorage
            })();
        }
    }, [type]); // Only depend on 'type' to avoid infinite loops

    const handleOptionSelect = (index: number) => {
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        if (!questions[currentQuestionIndex]) return;

        const correctAnswer = questions[currentQuestionIndex].answer;
        const isAnswerCorrect =
            questions[currentQuestionIndex].options[selectedOption!] ===
            correctAnswer;
        setIsCorrect(isAnswerCorrect);

        if (isAnswerCorrect) {
            setCorrectAnswers((prev) => prev + 1);
        }

        setShowModal(true);
    };

    const handleNextQuestion = () => {
        setShowModal(false);
        setSelectedOption(null);

        if (currentQuestionIndex < questions.length - 1) {
            // Continue to next question
            setCurrentQuestionIndex(currentQuestionIndex + 1);
        } else {
            // Calculate the percentage of correct answers
            const percentage = (correctAnswers / questions.length) * 100;

            // Show the results modal
            setShowModal(true);

            // After showing the results, redirect to the math difficulty page when the button is pressed
            const redirectToDifficulty = () => {
                router.push("/math_practice");
            };

            // Trigger redirect after a short delay (to give user time to see the results)
            setTimeout(redirectToDifficulty, 1000); // Adjust the timeout as needed
        }
    };

    if (questions.length === 0) {
        return <LoadingComponent />; // Show loading component if questions are not loaded
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="flex flex-col min-h-screen p-4 md:p-8 bg-gray-50 justify-center items-center">
            <div className="question-container bg-white p-6 md:p-8 shadow-md rounded-md transform transition-transform duration-500 hover:scale-105 hover:rotate-1 w-full max-w-md md:max-w-lg">
                <h1
                    className={`${open_sans.className} text-xl md:text-2xl font-bold mb-4 md:mb-6 text-center`}
                >
                    Question {currentQuestionIndex + 1} of {questions.length}
                </h1>
                <p className="text-md md:text-3xl text-nowrap select-none mb-3 md:mb-4 text-center">
                    {currentQuestion.query}
                </p>
                <ul className="options-list space-y-3 md:space-y-4">
                    {currentQuestion.options.map((option, index) => (
                        <li
                            key={index}
                            className={`p-3 md:p-4 border rounded-md cursor-pointer transition-all transform shadow-lg text-center ${
                                selectedOption === index
                                    ? "bg-blue-100 border-blue-500"
                                    : "hover:bg-gray-200 hover:scale-110"
                            }`}
                            onClick={() => handleOptionSelect(index)}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
                <button
                    className="mt-5 md:mt-6 px-5 md:px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all transform hover:scale-105 w-full"
                    onClick={handleSubmit}
                >
                    Submit
                </button>
            </div>

            {showModal && (
                <div className="modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300">
                    <div className="bg-white p-6 md:p-8 rounded-md shadow-lg w-full max-w-sm md:max-w-md">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
                            {isCorrect ? "Correct!" : "Wrong!"}
                        </h2>

                        {/* Only show the progress circle for the final modal */}
                        {currentQuestionIndex === questions.length - 1 && (
                            <div className="flex justify-center mb-4">
                                <div
                                    className="relative flex items-center justify-center w-24 h-24 rounded-full"
                                    style={{
                                        background: `conic-gradient(
                                #3b82f6 ${
                                    (correctAnswers / questions.length) * 100
                                }%, 
                                #f3f4f6 ${
                                    (correctAnswers / questions.length) * 100
                                }%)`,
                                    }}
                                >
                                    <div className="absolute text-xl font-semibold">
                                        {Math.round(
                                            (correctAnswers /
                                                questions.length) *
                                                100
                                        )}
                                        %
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Display correct answers percentage */}
                        {currentQuestionIndex === questions.length - 1 && (
                            <p className="text-center mb-4">
                                You answered {correctAnswers} out of{" "}
                                {questions.length} questions correctly.
                            </p>
                        )}

                        <button
                            className="px-5 md:px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all transform hover:scale-105 w-full"
                            onClick={handleNextQuestion}
                        >
                            {currentQuestionIndex < questions.length - 1
                                ? "Next Question"
                                : "Finish Quiz"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
