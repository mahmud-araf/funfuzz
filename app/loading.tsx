"use client";
import dynamic from "next/dynamic";

const LoadingComponent = dynamic(() => import("@/components/LoadingComponent"), { ssr: false });

export default function Loading() {

    return (
        <div>
            <LoadingComponent />
        </div>
    )
};
