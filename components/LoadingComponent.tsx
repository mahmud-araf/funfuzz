"use client";

import dynamic from "next/dynamic";
import girl_animation from "@/lottie/girl_loading.json";
import boy_animation from "@/lottie/boy_loading.json";
import admin_animation from "@/lottie/admin_loading.json";
import { useTheme } from "@/contexts/Theme_Context";

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function LoadingComponent() {

    const { theme } = useTheme();
    return (
        <div className="max-w-full h-screen m-4 flex flex-col justify-center items-center overflow-x-hidden">
            <Lottie className="w-1/2 h-1/2" animationData={theme === 'admin' ? admin_animation : theme === 'girl' ? girl_animation : boy_animation} />
        </div>
    );
}