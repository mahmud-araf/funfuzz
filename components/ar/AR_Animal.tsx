"use client";

import AR_Context from "@/contexts/AR_Context";
import { useContext, useEffect, useState, useRef } from "react";
import '@google/model-viewer';

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'model-viewer': any;
        }
    }
}

export default function AR_Animal() {
    const context = useContext(AR_Context);
    const modelViewerRef = useRef<any>(null);
    const [url, setUrl] = useState<string>('');
    const [animations, setAnimations] = useState<string[]>([]);
    const currentIndexRef = useRef(0);
    const animationTimerRef = useRef<NodeJS.Timeout | null>(null);

    if (!context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { ar_animal } = context; 
    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    const playNextAnimation = async () => {
        if (modelViewerRef.current && animations.length > 0) {
            const availableAnimations = modelViewerRef.current.availableAnimations;
            if (availableAnimations && availableAnimations.length > 0) {
                currentIndexRef.current = (currentIndexRef.current + 1) % availableAnimations.length;
                const nextAnimation = availableAnimations[currentIndexRef.current];
                
                // If duration is less than 5 seconds, multiply it until it's greater than 5
                modelViewerRef.current.animationName = nextAnimation;
                modelViewerRef.current.currentTime = 0;  // Reset the animation time
                modelViewerRef.current.timeScale = 1.0;  // Ensure normal playback speed
                modelViewerRef.current.play();

                const duration = modelViewerRef.current.duration;

                let modifiedDuration = duration;
                if (duration < 5 && duration > 0) {
                    while (modifiedDuration < 5) {
                        modifiedDuration += duration;
                    }
                }

                console.log(`Played ${ar_animal.name} - ${nextAnimation} (Original: ${duration.toFixed(2)}s, Modified: ${modifiedDuration.toFixed(2)}s)`);

                

                // Set up a timer with the modified duration as fallback
                if (availableAnimations.length > 1 && duration > 0) {
                    const timerDuration = (modifiedDuration) * 1000;
                    if (animationTimerRef.current) {
                        clearInterval(animationTimerRef.current);
                        animationTimerRef.current = null;
                    }
                    animationTimerRef.current = setInterval(playNextAnimation, timerDuration);
                }
            }
        }
    };

    useEffect(() => {
       if(ar_animal.modelURL){
        setUrl(`${ENDPOINT}/${ar_animal.modelURL}`);
        currentIndexRef.current = 0;
        setAnimations([]); // Reset animations when model changes
        
        // Clear any existing animation timer
        if (animationTimerRef.current) {
            clearInterval(animationTimerRef.current);
            animationTimerRef.current = null;
        }
        
        // Reset the model-viewer animations if it exists
        if (modelViewerRef.current) {
            modelViewerRef.current.pause();
            modelViewerRef.current.currentTime = 0;
            modelViewerRef.current.animationName = '';
        }
       }
    }, [ar_animal]);

    // Effect to initialize animations when model loads
    useEffect(() => {
        const handleLoad = () => {
            if (modelViewerRef.current) {
                const modelAnimations = modelViewerRef.current.availableAnimations;
                setAnimations(modelAnimations);
                
                // Reset and start playing the first animation
                currentIndexRef.current = 0;
                if (modelAnimations.length > 0) {
                    const firstAnimation = modelAnimations[0];
                    const duration = modelViewerRef.current.duration;
                    let modifiedDuration = duration;
                    
                    if (duration < 5 && duration > 0) {
                        while (modifiedDuration < 5) {
                            modifiedDuration += duration;
                        }
                    }
                    
                    console.log(`Playing ${ar_animal.name} - ${firstAnimation} (Original: ${duration.toFixed(2)}s, Modified: ${modifiedDuration.toFixed(2)}s)`);
                    
                    modelViewerRef.current.animationName = firstAnimation;
                    modelViewerRef.current.currentTime = 0;
                    modelViewerRef.current.timeScale = 1.0;
                    modelViewerRef.current.play();

                    // Set up a timer with the modified duration as fallback
                    if (modelAnimations.length > 1 && duration > 0) {
                        const timerDuration = (modifiedDuration) * 1000;
                        animationTimerRef.current = setInterval(playNextAnimation, timerDuration);
                    }
                }
            }
        };

        if (modelViewerRef.current) {
            modelViewerRef.current.addEventListener('load', handleLoad);
        }

        return () => {
            if (modelViewerRef.current) {
                modelViewerRef.current.removeEventListener('load', handleLoad);
            }
            if (animationTimerRef.current) {
                clearInterval(animationTimerRef.current);
                animationTimerRef.current = null;
            }
        };
    }, [ar_animal]);

    useEffect(() => {
        if (!animations.length) return;

        const handlePlay = () => {
            if (modelViewerRef.current) {
                const duration = modelViewerRef.current.duration;
                console.log(`Now playing - ${ar_animal.name}: ${modelViewerRef.current.animationName} (duration: ${duration.toFixed(2)}s)`);
            }
        };

        const handleAnimationFinish = () => {
            console.log(`Finished playing - ${ar_animal.name} - ${modelViewerRef.current.animationName}`)
        }

        if (modelViewerRef.current) {
            modelViewerRef.current.addEventListener('play', handlePlay);
            modelViewerRef.current.addEventListener('finished', handleAnimationFinish);
        }

        return () => {
            if (modelViewerRef.current) {
                modelViewerRef.current.removeEventListener('play', handlePlay);
                modelViewerRef.current.removeEventListener('finished', handleAnimationFinish);
            }
            if (animationTimerRef.current) {
                clearInterval(animationTimerRef.current);
                animationTimerRef.current = null;
            }
        };
    }, [ar_animal]);

    return (
        <div className="w-full flex flex-1 justify-center items-center">
            <div className="w-full h-[70vh] overflow-visible ">
            {ar_animal.modelURL ? (
                <model-viewer
                ref={modelViewerRef}
                src={url}
                alt={ar_animal.name}
                camera-controls
                shadow-intensity="1"
                ar
                autoplay
                auto-rotate
                exposure="1"
                environment-image="neutral"
                camera-orbit="0deg 75deg 105%"
                field-of-view="30deg"
                ar-modes="webxr scene-viewer quick-look"
                style={{ width: '100%', height: '100%' }}
                renderer-settings='{
                    "powerPreference": "high-performance",
                    "antialias": true,
                    "alpha": false,
                    "clearcoat": true,
                    "toneMapping": "aces",
                    "physicallyCorrectLights": true
                }'
                interaction-prompt="none"
                reveal="auto"
                loading="eager"
                ></model-viewer>
            ) : (
                <p className="text-2xl text-red-500 flex items-center justify-center w-full mt-20 pt-10">No Animal Selected</p>
            )}
            </div>
        </div>
    );
};
