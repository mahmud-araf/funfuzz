"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import animation from "@/lottie/math.json";
import { sriracha, open_sans } from "@/lib/font";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function MathDifficulty() {
    const router = useRouter();

    return (
        <div className="outer-container flex flex-col min-h-screen p-8 bg-white">
            <div className="flex justify-center md:justify-around items-center">
                <div className="difficulty-container flex flex-col items-center bg-gray-100 p-8 relative">
                    <div className="top-0 left-0 p-8">
                        <p
                            className={`${sriracha.className} text-3xl text-[var(--p-bg)] font-bold text-nowrap`}
                        >
                            Select a difficulty level:
                        </p>
                    </div>
                    <div className="buttons-container mt-12">
                        <ul className="difficulty-list">
                            <li className="li" data-icon="E" onClick={() => {router.push("/math_quiz")}}>
                                <p>Easy</p>
                            </li>
                            <li className="li" data-icon="M" onClick={() => {router.push("/math_quiz")}}>
                                <p>Medium</p>
                            </li>
                            <li className="li" data-icon="H" onClick={() => {router.push("/math_quiz")}}>
                                <p>Hard</p>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="hidden md:block mt-5 md:mt-0">
                    <Lottie
                        className="w-[100%] h-[100%]"
                        animationData={animation}
                    />
                </div>
            </div>
        </div>
    );
}
