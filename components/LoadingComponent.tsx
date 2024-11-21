"use client";

import dynamic from "next/dynamic";
import animation from "@/lottie/loading.json";


const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function LoadingComponent() {
    return (
        <div className="w-full h-screen m-4 flex flex-col justify-center items-center">
            <Lottie className="w-1/2 h-1/2" animationData={animation} />
        </div>
    );
}