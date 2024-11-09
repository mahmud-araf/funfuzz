"use client";

import AR_Context from "@/contexts/AR_Context";
import { useContext, useEffect, useState } from "react";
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

    if (!context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { ar_animal } = context;
    const [url, setUrl] = useState<string>('');

    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    useEffect(() => {
        console.log(`Model URL: ${ENDPOINT}/${ar_animal.modelURL}`);
        setUrl(`${ENDPOINT}/${ar_animal.modelURL}`);
    }, [ar_animal]);

    return (
        <div className="w-full flex flex-1 justify-center items-center">
            <div className="w-[80%] h-[70vh] overflow-visible ">
            {ar_animal.modelURL ? (
                <model-viewer
                src={url}
                alt={ar_animal.name}
                camera-controls
                shadow-intensity="1"
                ar
                auto-rotate
                ar-modes="webxr scene-viewer quick-look"
                style={{ width: '100%', height: '100%' }}
                ></model-viewer>
            ) : (
                <p className="text-2xl text-red-500 flex items-center justify-center w-full mt-20 pt-10">3D model not available</p>
            )}
            </div>
        </div>
    );


};
