// pages/MathQuiz.js
"use client";

import { SetStateAction, useState } from "react";
import { open_sans } from "@/lib/font";

export default function MathQuiz() {
    const [showModal, setShowModal] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);

    const handleOptionSelect = (index: number | SetStateAction<null>) => {
        setSelectedOption(index);
    };

    const handleSubmit = () => {
        setIsCorrect(selectedOption === 1); // Static case for demonstration
        setShowModal(true);
    };

    const handleNextQuestion = () => {
        setShowModal(false);
        setSelectedOption(null);
    };

    return (
        <div className="flex flex-col min-h-screen p-4 md:p-8 bg-gray-50 justify-center items-center">
            <div className="question-container bg-white p-6 md:p-8 shadow-md rounded-md transform transition-transform duration-500 hover:scale-105 hover:rotate-1 w-full max-w-md md:max-w-lg">
                <h1
                    className={`${open_sans.className} text-xl md:text-2xl font-bold mb-4 md:mb-6 text-center`}
                >
                    Question 1 of 5
                </h1>
                <p className="text-md md:text-3xl text-nowrap select-none mb-3 md:mb-4 text-center">
                    What is 2 + 2?
                </p>
                <ul className="options-list space-y-3 md:space-y-4">
                    {["3", "4", "5", "6"].map((option, index) => (
                        <li
                            key={index}
                            className={`p-3 md:p-4 border rounded-md cursor-pointer transition-all transform shadow-lg text-center ${
                                selectedOption === index
                                    ? "bg-blue-100 border-blue-500"
                                    : "hover:bg-[--table] hover:scale-110"
                            }`}
                            onClick={() => handleOptionSelect(index)}
                        >
                            {option}
                        </li>
                    ))}
                </ul>
                <button
                    className="mt-5 md:mt-6 px-5 md:px-6 py-2 bg-[--button-1] text-white rounded-md hover:bg-[--button-2] transition-all transform hover:scale-105 w-full"
                    onClick={handleSubmit}
                >
                    Submit
                </button>
            </div>

            {showModal && (
                <div className="modal fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 transition-opacity duration-300">
                    <div className="bg-white p-6 md:p-8 rounded-md shadow-lg transform transition-transform duration-500 hover:scale-105 w-full max-w-sm md:max-w-md">
                        <h2 className="text-xl md:text-2xl font-bold mb-4 text-center">
                            {isCorrect ? "Correct!" : "Wrong!"}
                        </h2>
                        <button
                            className="px-5 md:px-6 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition-all transform hover:scale-105 w-full"
                            onClick={handleNextQuestion}
                        >
                            Next Question
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
