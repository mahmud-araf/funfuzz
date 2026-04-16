"use client"
import dynamic from 'next/dynamic';

const AR_Component = dynamic(() => import('@/components/ar/AR_Component'), { ssr: false });

export default function page() {

    return(
        <div className="max-w-full min-h-screen">
            <AR_Component/>
        </div>
    )
    
};


