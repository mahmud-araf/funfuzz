"use client";
import Div_Context from "@/contexts/Div_Context";
import { sriracha } from "@/lib/font"
import Link from "next/link"
import { useContext } from "react";
import { useInView } from "react-intersection-observer"

const features = [
    {
        id: 1,
        name: "Math Practice",
        description: "Children can explore math through engaging, interactive exercises tailored to their interests and skill levels. They choose their favorite problem types, adjust the difficulty, and receive instant feedback with correct solutions. At the end, they’ll see their total score, offering a fun way to track progress and celebrate improvement.",
        image: "/math_practice.png",
        path: "/math_practice",
        div: "mathPractice"
    },
    {
        id: 2,
        name: "Word Practice",
        description: "Young learners can strengthen their spelling abilities with an enjoyable, hands-on approach. They select word categories and difficulty settings, submit their answers, and discover the correct spellings right away. As each session concludes, they’ll view their final score, encouraging confidence and continuous learning.",
        image: "/word_practice.png",
        path: "/word_practice",
        div: "wordPractice"
    },
    {
        id: 3,
        name: "Animal AR",
        description: "Through captivating augmented reality, children can bring animals to life in their own space. They’ll view each creature from different angles, experiment with various sizes, and imagine the animal thriving in diverse habitats. This immersive experience transforms their surroundings into a magical, interactive wildlife adventure.",
        image: "/ar_animals.png",
        path: "/ar_animal",
        div: "arAnimal"

    },
    {
        id: 4,
        name: "Story Telling",
        description: "Inspire creativity and spark imagination as children craft their own animated stories. By choosing characters, settings, and plots, they watch their tales unfold with lively visuals and sound effects. With the ability to share these stories, young authors delight in bringing their vibrant worlds to friends and family.",
        image: "/story_telling.png",
        path: "/story_telling",
        div: "storyTelling"

    }
]

export default function Features() {

    const div_context = useContext(Div_Context);

    if (!div_context) {
        throw new Error("Div_Context must be inside a Provider");
    }

    const { setDiv } = div_context;


    return (
        <div className="max-w-full min-h-screen overflow-x-hidden flex flex-col justify-start items-center gap-10">
            <h1 className={`${sriracha.className} mt-5 md:mt-3 text-2xl md:text-4xl text-[var(--sec-bg)] font-bold text-center tracking-wider`}>Our Exclusive Features:</h1>
            {features.map((feature) => {
                const { ref, inView } = useInView({ threshold: 0.25, triggerOnce: false });
                const initialTranslate = feature.id % 2 === 0 ? '-translate-x-1/2' : 'translate-x-1/2';
                const translateClass = inView ? 'translate-x-0 opacity-100' : `${initialTranslate} opacity-0`;

                return feature.id % 2 === 0 ? (
                    <div
                        ref={ref}
                        key={feature.id}
                        className={`w-full  md:p-4 flex flex-col md:flex-row justify-around items-center transform duration-700 ease-out ${translateClass}`}
                    >
                        <img src={feature.image} alt={feature.name} className="w-[70%] h-[70%] md:w-[40%] md:h-[40%] object-cover rounded-lg" />
                        <div className="w-[80%] md:w-[50%] p-5 md:p-0 flex flex-col justify-center items-start gap-4">
                            <h2 className={`text-xl md:text-3xl text-[var(--p-bg)] font-bold tracking-wide`}>{feature.name}</h2>
                            <p className="text-sm md:text-lg text-slate-600">{feature.description}</p>
                            <Link href={feature.path} className="text-lg bg-[var(--sec-bg)] text-white font-semibold tracking-wide px-4 py-2" onClick={() => {
                                setDiv(feature.div);
                            }}>
                                Explore
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div
                        ref={ref}
                        key={feature.id}
                        className={`w-full md:p-4 flex flex-col-reverse md:flex-row justify-around items-center transition-transform duration-700 ease-out ${translateClass}`}
                    >
                        <div className="w-[80%] md:w-[50%] p-5 md:p-0 flex flex-col justify-center items-start gap-4">
                            <h2 className={`text-xl md:text-3xl text-[var(--p-bg)] font-bold tracking-wide`}>{feature.name}</h2>
                            <p className="text-sm md:text-lg text-slate-600">{feature.description}</p>
                            <Link href={feature.path} className="text-lg bg-[var(--sec-bg)] text-white font-semibold tracking-wide px-4 py-2" onClick={() => {
                                setDiv(feature.div);
                            }}>
                                Explore
                            </Link>
                        </div>
                        <img src={feature.image} alt={feature.name} className="w-[70%] h-[70%] md:w-[40%] md:h-[40%] object-cover rounded-lg" />
                    </div>
                )
            })}
        </div>
    )
};