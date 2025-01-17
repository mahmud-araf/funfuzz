"use client";

import { useEffect, useState } from "react";
import { open_sans } from "@/lib/font";
import { useSearchParams } from "next/navigation";
import useMath from "@/hooks/useMath"
import { MathQuiz_Details } from "@/types/Math_Type";
import { useRouter } from "next/navigation";
import LoadingComponent from "../LoadingComponent";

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
        // Clear stored questions when type changes
        sessionStorage.removeItem("mathQuizQuestions");
        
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
                router.push("/math_difficulty");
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
        <div className="flex flex-col min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-50 justify-center items-center mt-14">
            <div className="question-container bg-white p-8 shadow-xl rounded-2xl transform transition-all duration-500 hover:scale-102 w-full max-w-md md:max-w-lg border border-gray-100">
                <div className="mb-6">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                        ></div>
                    </div>
                    <h1 className={`${open_sans.className} text-xl md:text-2xl font-bold mt-4 text-center text-gray-800`}>
                        Question {currentQuestionIndex + 1} of {questions.length}
                    </h1>
                </div>
                <div className="bg-blue-50 p-6 rounded-xl mb-6">
                    <p className="text-md md:text-3xl font-semibold text-gray-800 select-none text-center">
                        {currentQuestion.query} ?
                    </p>
                </div>
                <ul className="options-list space-y-4">
                    {currentQuestion.options.map((option, index) => (
                        <li
                            key={index}
                            className={`p-4 border-2 rounded-xl cursor-pointer transition-all duration-300 transform text-center ${
                                selectedOption === index
                                    ? "bg-blue-500 text-white border-blue-600 scale-105 shadow-lg"
                                    : "hover:bg-blue-100 hover:border-blue-300 hover:scale-102 border-gray-200"
                            }`}
                            onClick={() => handleOptionSelect(index)}
                        >
                            <span className="text-lg">{option}</span>
                        </li>
                    ))}
                </ul>
                <button
                    className="mt-8 px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 w-full font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                    onClick={handleSubmit}
                    disabled={selectedOption === null}
                >
                    Submit Answer
                </button>
            </div>

            {showModal && (
                <div className="modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm transition-opacity duration-300 z-50">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm md:max-w-md transform transition-all duration-500 scale-100">
                        {currentQuestionIndex === questions.length - 1 ? (
                            <>
                                <h2 className={`text-2xl md:text-3xl font-bold mb-6 text-center ${(correctAnswers / questions.length) * 100 >= 70 ? 'text-green-500' : 'text-yellow-500'}`}>
                                    {(correctAnswers / questions.length) * 100 >= 70 
                                        ? "🎉 Congratulations! 🎉" 
                                        : "🌟 Good Try! 🌟"}
                                </h2>
                                <div className="flex justify-center mb-6">
                                    <div className="relative flex items-center justify-center w-32 h-32 rounded-full">
                                        <div
                                            className="absolute w-full h-full rounded-full"
                                            style={{
                                                background: `conic-gradient(
                                                    ${(correctAnswers / questions.length) * 100 >= 70 ? '#22c55e' : '#f59e0b'} ${
                                                    (correctAnswers / questions.length) * 100
                                                }%, 
                                                #f3f4f6 ${(correctAnswers / questions.length) * 100}%)`,
                                                transition: 'all 0.5s ease-in-out'
                                            }}
                                        ></div>
                                        <div className="relative flex flex-col items-center justify-center w-28 h-28 rounded-full bg-white">
                                            <span className="text-3xl font-bold">
                                                {Math.round((correctAnswers / questions.length) * 100)}%
                                            </span>
                                            <span className="text-sm text-gray-500">Score</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-center mb-4 text-gray-600">
                                    You got {correctAnswers} out of {questions.length} questions right!
                                </p>
                                <p className="text-center mb-6 text-gray-600 italic">
                                    {(correctAnswers / questions.length) * 100 >= 70 
                                        ? "Amazing work! You've mastered this level! 🏆" 
                                        : "Keep practicing! You're getting better! 💪"}
                                </p>
                            </>
                        ) : (
                            <h2 className={`text-2xl md:text-3xl font-bold mb-6 text-center ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                                {isCorrect ? "✅ Correct!" : "❌ Wrong!"}
                            </h2>
                        )}

                        <button
                            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all transform hover:scale-105 w-full font-semibold shadow-md"
                            onClick={handleNextQuestion}
                        >
                            {currentQuestionIndex < questions.length - 1
                                ? "Next Question →"
                                : "Finish Quiz"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
