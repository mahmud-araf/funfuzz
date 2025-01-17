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
    const [currentAnimation, setCurrentAnimation] = useState<string>('');
    const [animations, setAnimations] = useState<string[]>([]);
    const currentIndexRef = useRef(0);

    if (!context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { ar_animal } = context; 
    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    useEffect(() => {
       if(ar_animal.modelURL){
        setUrl(`${ENDPOINT}/${ar_animal.modelURL}`);
        currentIndexRef.current = 0;
        setAnimations([]); // Reset animations when model changes
       }
    }, [ar_animal]);

    // Effect to initialize animations when model loads
    useEffect(() => {
        if (modelViewerRef.current) {
            const modelAnimations = modelViewerRef.current.availableAnimations;
            // console.log('Available animations:', modelAnimations);
            setAnimations(modelAnimations);
        }
    }, [url]);

    useEffect(() => {
        if (!animations.length) return; // Don't proceed if no animations
    
        let isPlaying = false;
    
        const playNextAnimation = () => {
            if (modelViewerRef.current && !isPlaying) {
                isPlaying = true;
                const nextAnimation = animations[currentIndexRef.current];
                modelViewerRef.current.animationName = nextAnimation;
                modelViewerRef.current.play();
            }
        };
    
        const handleAnimationFinish = () => {
            isPlaying = false;
            // Update the index for the next animation
            // console.log("finished animation", currentIndexRef.current)
            const nextIndex = (currentIndexRef.current + 1) % animations.length;
            currentIndexRef.current = nextIndex;
    
            // Play the next animation
            playNextAnimation();
        };
    
        if (modelViewerRef.current) {
            modelViewerRef.current.addEventListener('animation-finish', handleAnimationFinish);
    
            // Start playing animations if not already playing
            if (!isPlaying) {
                playNextAnimation();
            }
        }
    
        return () => {
            if (modelViewerRef.current) {
                modelViewerRef.current.removeEventListener('animation-finish', handleAnimationFinish);
            }
        };
    }, [animations]); // Dependency array only depends on animations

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
