"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { sriracha } from "@/lib/font";
import LoadingComponent from "../LoadingComponent";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function WordDifficulty() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleDifficultySelect = async (type: string) => {
        setLoading(true);
        setError(null); // Clear any existing errors

        // Navigate to the quiz page with the type as a query parameter
        setTimeout(() => {
            router.push(`/word_practice?type=${type}`);
        }, 2000);
        
        
    };

    return (
        <div className="max-w-full min-h-screen flex flex-col mt-8 md:mt-16 bg-white px-3">
            <div className="flex justify-between items-center w-full gap-8">
                <div className="difficulty-container flex flex-col items-center bg-gray-100 pt-2 px-4 relative flex-1 max-w-xl">
                    <div className="top-0 left-0 pt-2 px-4 pb-4">
                        <p
                            className={`${sriracha.className} text-3xl text-[var(--sec-bg)] font-bold text-nowrap`}
                        >
                            Select a difficulty level:
                        </p>
                    </div>
                    {error && (
                        <p className="text-red-500 text-sm mt-2">{error}</p>
                    )}
                    <div className="buttons-container mt-12">
                        <ul className="difficulty-list">
                            {["easy", "medium", "hard"].map((type) => (
                                <li
                                    key={type}
                                    className={`li ${
                                        loading
                                            ? "cursor-not-allowed opacity-50"
                                            : "cursor-pointer"
                                    }`}
                                    data-icon={type.charAt(0).toUpperCase()}
                                    onClick={() =>
                                        !loading && handleDifficultySelect(type)
                                    }
                                >
                                    <p>
                                        {type.charAt(0).toUpperCase() +
                                            type.slice(1)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {loading && <LoadingComponent />}
                </div>
                <div className="hidden md:block mt-2 md:mt-0 flex-1">
                    <img src="/word.png" alt="word" className="w-[90%] h-[90%] drop-shadow-xl object-contain transform hover:scale-105 duration-300 transition-transform ease-in-out" />
                </div>
            </div>
            {/* Toast Container for displaying notifications */}
            <ToastContainer
                position="bottom-left"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
}