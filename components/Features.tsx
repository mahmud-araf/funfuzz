"use client";

import { sriracha } from "@/lib/font"
import Link from "next/link"
import { useInView } from "react-intersection-observer"
import { useDiv } from "@/contexts/Div_Context";

const features = [
    {
        id: 1,
        name: "Math Practice",
        description: "Children can explore math through engaging, interactive exercises tailored to their interests and skill levels. They choose their favorite problem types, adjust the difficulty, and receive instant feedback with correct solutions. At the end, they'll see their total score, offering a fun way to track progress and celebrate improvement.",
        image: "/math_practice.png",
        path: "/math_difficulty",
        div: "mathPractice"
    },
    {
        id: 2,
        name: "Word Practice",
        description: "Young learners can strengthen their spelling abilities with an enjoyable, hands-on approach. They select word categories and difficulty settings, submit their answers, and discover the correct spellings right away. As each session concludes, they'll view their final score, encouraging confidence and continuous learning.",
        image: "/word_practice.png",
        path: "/word_difficulty",
        div: "wordPractice"
    },
    {
        id: 3,
        name: "Animal AR",
        description: "Through captivating augmented reality, children can bring animals to life in their own space. They'll view each creature from different angles, experiment with various sizes, and imagine the animal thriving in diverse habitats. This immersive experience transforms their surroundings into a magical, interactive wildlife adventure.",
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
    const { setActiveDiv, setPreviousDiv } = useDiv();
    
    // Create individual refs for each feature
    const feature1Ref = useInView({ threshold: 0.25, triggerOnce: false });
    const feature2Ref = useInView({ threshold: 0.25, triggerOnce: false });
    const feature3Ref = useInView({ threshold: 0.25, triggerOnce: false });
    const feature4Ref = useInView({ threshold: 0.25, triggerOnce: false });
    
    const featureRefs = [feature1Ref, feature2Ref, feature3Ref, feature4Ref];

    return (
        <div id="features" className="max-w-full py-16 md:py-24 overflow-x-hidden flex flex-col justify-start items-center gap-16 md:gap-24 bg-gradient-to-b from-white via-[#fef9f5] to-white">
            <div className="text-center space-y-4 px-6">
                <h1 className={`${sriracha.className} text-2xl md:text-4xl text-[var(--sec-bg)] font-bold tracking-wider animate-fade-up`}>
                    Our Exclusive Features
                </h1>
                <p className={`text-slate-600 text-lg md:text-xl max-w-2xl mx-auto animate-fade-up animation-delay-200`}>
                    Discover a world of interactive learning experiences designed to make education fun and engaging
                </p>
            </div>
            
            {features.map((feature, index) => {
                const { ref, inView } = featureRefs[index];
                const initialTranslate = feature.id % 2 === 0 ? '-translate-x-1/2' : 'translate-x-1/2';
                const translateClass = inView ? 'translate-x-0 opacity-100' : `${initialTranslate} opacity-0`;

                return feature.id % 2 === 0 ? (
                    <div
                        ref={ref}
                        key={feature.id}
                        className={`w-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col md:flex-row justify-between items-center transform duration-700 ease-out ${translateClass}`}
                    >
                        <div className="w-full md:w-[45%] relative group">
                            <img
                                src={feature.image} 
                                alt={feature.name}
                                width={500}
                                height={300}
                                className="w-full h-auto object-contain rounded-2xl shadow-xl group-hover:scale-[1.02] transition-transform duration-300" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="w-full md:w-[45%] p-6 md:p-0 flex flex-col justify-center items-start gap-6">
                            <h2 className={`${sriracha.className} text-2xl md:text-4xl text-[var(--p-bg)] font-bold tracking-wide`}>
                                {feature.name}
                            </h2>
                            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                            <Link 
                                href={feature.path} 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--sec-bg)] text-white rounded-full font-semibold tracking-wide hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
                                onClick={() => {
                                    setActiveDiv(feature.div);
                                    setPreviousDiv(feature.div);
                                }}
                            >
                                Explore Now
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                    </div>
                ) : (
                    <div
                        ref={ref}
                        key={feature.id}
                        className={`w-full max-w-7xl mx-auto px-6 md:px-8 flex flex-col-reverse md:flex-row justify-between items-center transform duration-700 ease-out ${translateClass}`}
                    >
                        <div className="w-full md:w-[45%] p-6 md:p-0 flex flex-col justify-center items-start gap-6">
                            <h2 className={`${sriracha.className} text-2xl md:text-4xl text-[var(--p-bg)] font-bold tracking-wide`}>
                                {feature.name}
                            </h2>
                            <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                                {feature.description}
                            </p>
                            <Link 
                                href={feature.path} 
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--sec-bg)] text-white rounded-full font-semibold tracking-wide hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
                                onClick={() => {
                                    setActiveDiv(feature.div);
                                    setPreviousDiv(feature.div);
                                }}
                            >
                                Explore Now
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </Link>
                        </div>
                        <div className="w-full md:w-[45%] relative group">
                            <img
                                src={feature.image} 
                                alt={feature.name}
                                width={500}
                                height={300}
                                className="w-full h-auto object-contain rounded-2xl shadow-xl group-hover:scale-[1.02] transition-transform duration-300" 
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                    </div>
                );
            })}
        </div>
    );
}