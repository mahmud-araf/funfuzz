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
                
                
                
                // Set animation name through attribute
                modelViewerRef.current.setAttribute('animation-name', nextAnimation);
                modelViewerRef.current.currentTime = 0;
                modelViewerRef.current.timeScale = 1.0;

                // Wait for model-viewer to complete any pending updates
                await modelViewerRef.current.updateComplete;
                
                // Play with single repetition
                modelViewerRef.current.play({ repetitions: 1 });
            }
        }
    };

    useEffect(() => {
       if(ar_animal.modelURL){
        setUrl(`${ENDPOINT}/${ar_animal.modelURL}`);
        currentIndexRef.current = 0;
        setAnimations([]); // Reset animations when model changes
        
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
        const handleLoad = async () => {
            if (modelViewerRef.current) {
                const modelAnimations = modelViewerRef.current.availableAnimations;
                setAnimations(modelAnimations);
                
                // Reset and start playing the first animation
                currentIndexRef.current = 0;
                if (modelAnimations.length > 0) {
                    const firstAnimation = modelAnimations[0];
                    
                    // Set animation name through attribute
                    modelViewerRef.current.setAttribute('animation-name', firstAnimation);
                    modelViewerRef.current.currentTime = 0;
                    modelViewerRef.current.timeScale = 1.0;

                    await modelViewerRef.current.updateComplete;
                    
                    // Play with single repetition
                    modelViewerRef.current.play({ repetitions: 1 });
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
        };
    }, [ar_animal]);

    useEffect(() => {
        if (!animations.length) return;

        const handlePlay = () => {
            if (modelViewerRef.current) {
                console.log(`Playing - ${ar_animal.name}: ${modelViewerRef.current.getAttribute('animation-name')}`);
            }
        };

        const handleAnimationFinish = () => {
            console.log(`Finished - ${ar_animal.name}: ${modelViewerRef.current.getAttribute('animation-name')}`);
            playNextAnimation();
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
        };
    }, [animations]);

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
