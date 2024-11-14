"use client";

import dynamic from "next/dynamic";
import animation from "@/lottie/loading.json";
import { sriracha } from "@/lib/font";


const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function LoadingComponent() {
    return (
        <div className="w-full h-screen m-4 flex flex-col justify-center items-center">
            <Lottie className="w-1/2 h-1/2" animationData={animation} />
            <p className={`${sriracha.className} text-3xl font-bold text-[var(--sec-bg)]`}>On the way...</p>
        </div>
    );
}