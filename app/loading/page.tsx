"use client";
import dynamic from "next/dynamic";

const LoadingComponent = dynamic(() => import("@/components/LoadingComponent"), { ssr: false });

export default function page() {

    return (
        <div>
            <LoadingComponent />
        </div>
    )
};
