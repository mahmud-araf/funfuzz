"use client"
import dynamic from 'next/dynamic';

const AR_Component = dynamic(() => import('@/components/ar/AR_Component'), { ssr: false });

export default function page() {

    return(
        <div>
            <AR_Component/>
        </div>
    )
    
};


