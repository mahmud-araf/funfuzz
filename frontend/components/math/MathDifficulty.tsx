"use client";

import { useRouter } from "next/navigation";
import { sriracha } from "@/lib/font";
import useMath from "@/hooks/useMath";
import { MathQuiz_Details } from "@/types/Math_Type";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function MathDifficulty() {
    const router = useRouter();
    const { getMath } = useMath();

    const handleDifficultySelect = async (type: string) => {
        sessionStorage.removeItem("mathQuizQuestions");
        sessionStorage.removeItem("mathData");

        try {
            const data = await getMath(type);

            if (Array.isArray(data)) {
                const formattedData = data.map(
                    (item: MathQuiz_Details, index: number) => ({
                        id: index + 1,
                        query: item.query,
                        answer: item.answer,
                        type: item.type,
                        options: item.options,
                    })
                );

                // Save data to sessionStorage
                if (typeof window !== "undefined") {
                    sessionStorage.setItem(
                        "mathData",
                        JSON.stringify(formattedData)
                    );
                }

                // Navigate to the quiz page with the type as a query parameter
                setTimeout(() => {
                    router.push(`/math_quiz?type=${type}`);
                }, 1000);
            } else {
                // Handle the case when the data is not an array (e.g., a message or empty data)
                if (data?.message) {
                    toast.error(
                        <div className="flex items-center gap-2">
                            <span>
                                {data?.message
                                    ? data?.message
                                    : "No quiz available for this type"}
                            </span>
                        </div>,
                        {
                            position: "bottom-right",
                            autoClose: 3000,
                        }
                    );
                } else {
                    toast.error(
                        <div className="flex items-center gap-2">
                            <span>
                                {data?.message
                                    ? data?.message
                                    : "No quiz available for this type"}
                            </span>
                        </div>,
                        {
                            position: "bottom-right",
                            autoClose: 3000,
                        }
                    );
                }
            }
        } catch (err) {
            console.error("Failed to fetch math quiz data:", err);
            toast.error("Failed to load quiz data. Please try again.");
        }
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
                    <div className="buttons-container mt-12">
                        <ul className="difficulty-list">
                            {["easy", "medium", "hard"].map((type) => (
                                <li
                                    key={type}
                                    className={`li cursor-pointer`}
                                    data-icon={type.charAt(0).toUpperCase()}
                                    onClick={() => handleDifficultySelect(type)}
                                >
                                    <p>
                                        {type.charAt(0).toUpperCase() +
                                            type.slice(1)}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                <div className="hidden md:block mt-2 md:mt-0 flex-1">
                    <img src="/math.png" alt="Math" className="w-[90%] h-[90%] drop-shadow-xl object-contain transform hover:scale-105 duration-300 transition-transform ease-in-out" />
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