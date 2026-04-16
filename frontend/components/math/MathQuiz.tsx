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
    const [showFinalResults, setShowFinalResults] = useState(false);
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

    const handleNext = () => {
        setShowModal(false);
        setSelectedOption(null);
        setShowFinalResults(false);

        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };

    if (questions.length === 0) {
        return <LoadingComponent />; // Show loading component if questions are not loaded
    }

    const currentQuestion = questions[currentQuestionIndex];

    return (
        <div className="flex flex-col min-h-screen p-4 md:p-8 bg-gradient-to-br from-blue-50 to-purple-50 justify-center items-center mt-4 md:mt-20">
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
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm z-50">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
                        {currentQuestionIndex === questions.length - 1 && showFinalResults ? (
                            <div className="text-center">
                                <h2 className={`text-3xl font-bold mb-4 ${
                                    (correctAnswers / questions.length) * 100 >= 70 
                                        ? 'text-green-500' 
                                        : 'text-yellow-500'
                                }`}>
                                    {(correctAnswers / questions.length) * 100 >= 70 
                                        ? "🎉 Excellent Work!" 
                                        : "🌟 Keep Practicing!"}
                                </h2>
                                <div className="flex justify-center mb-6">
                                    <div className="relative flex items-center justify-center w-32 h-32">
                                        <svg className="w-full h-full" viewBox="0 0 100 100">
                                            <circle
                                                className="text-gray-200 stroke-current"
                                                strokeWidth="10"
                                                cx="50"
                                                cy="50"
                                                r="40"
                                                fill="transparent"
                                            ></circle>
                                            <circle
                                                className={`${
                                                    (correctAnswers / questions.length) * 100 >= 70 
                                                        ? 'text-green-500' 
                                                        : 'text-yellow-500'
                                                } stroke-current`}
                                                strokeWidth="10"
                                                strokeLinecap="round"
                                                cx="50"
                                                cy="50"
                                                r="40"
                                                fill="transparent"
                                                strokeDasharray={`${(correctAnswers / questions.length) * 251.2} 251.2`}
                                                transform="rotate(-90 50 50)"
                                            ></circle>
                                        </svg>
                                        <div className="absolute flex flex-col items-center">
                                            <span className="text-3xl font-bold">
                                                {Math.round((correctAnswers / questions.length) * 100)}%
                                            </span>
                                            <span className="text-sm text-gray-500">Score</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-xl text-gray-600 mb-6">
                                    You got {correctAnswers} out of {questions.length} questions correct!
                                </p>
                                <button
                                    onClick={() => router.push("/math_difficulty")}
                                    className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-lg font-semibold"
                                >
                                    Finish Quiz
                                </button>
                            </div>
                        ) : (
                            <>
                                <h2 className={`text-2xl font-bold text-center ${
                                    isCorrect ? 'text-green-500' : 'text-red-500'
                                } mb-4`}>
                                    {isCorrect ? "✅ Correct!" : "❌ Incorrect"}
                                </h2>
                                <p className="text-center text-gray-600 mb-6">
                                    {isCorrect 
                                        ? "Great job! Keep it up!" 
                                        : `The correct answer was ${questions[currentQuestionIndex].answer}`
                                    }
                                </p>
                                <button
                                    onClick={currentQuestionIndex === questions.length - 1 ? () => setShowFinalResults(true) : handleNext}
                                    className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all"
                                >
                                    {currentQuestionIndex === questions.length - 1 ? "Show Results" : "Next Question →"}
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
