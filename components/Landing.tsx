"use client";

import animation from '@/lottie/baby_welcoming.json';
import { sriracha, open_sans } from '@/lib/font';
import dynamic from 'next/dynamic';
import { useContext, useEffect } from 'react';
import SignIn_Context from '@/contexts/SignIn_Context';
import Link from 'next/link';

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function Landing() {

    const signin_context = useContext(SignIn_Context);  

    if(!signin_context)
    {
      throw new Error("SignIn_Context must be inside a Provider"); 
    }

    const { setSignIn } = signin_context;

    useEffect(() => {
      setSignIn(true);
    }, []);

    return (
        <div className="bg-gradient-to-b from-white via-[#fef9f5] to-white w-full min-h-screen flex flex-col-reverse gap-6 md:flex-row justify-end md:justify-center items-center md:items-start my-1">
          <div className="w-full md:w-[50%] flex flex-col items-center justify-center self-stretch p-6 md:p-12">
            <div className="space-y-6 max-w-xl">
              <h1 className={`${sriracha.className} text-center md:text-left tracking-wider text-nowrap text-4xl md:text-5xl lg:text-6xl text-[var(--p-bg)] font-bold animate-fade-up`}>
                FunFuzz
              </h1>
              <p className={`${open_sans.className} tracking-wide text-lg md:text-xl lg:text-2xl text-wrap text-center md:text-left text-[var(--sec-bg)] animate-fade-up animation-delay-200`}>
                Where Learning Meets Adventure!
              </p>
              <p className={`${open_sans.className} tracking-wide text-base md:text-lg text-wrap text-center md:text-left text-slate-600 animate-fade-up animation-delay-300`}>
                FunFuzz is an interactive learning platform where kids can sharpen their math and word skills, explore animals in augmented reality, and immerse themselves in creative storytelling adventures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center animate-fade-up animation-delay-400">
                <Link 
                  href="/signup" 
                  className="px-8 py-3 bg-[var(--p-bg)] text-white rounded-full font-semibold tracking-wide hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-xl"
                >
                  Get Started
                </Link>
                <Link 
                  href="#features" 
                  className="px-8 py-3 border-2 border-[var(--sec-bg)] text-[var(--sec-bg)] rounded-full font-semibold tracking-wide hover:scale-105 transition-transform duration-300"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="w-[80%] md:w-[45%] lg:w-[40%] mt-5 md:mt-0 flex justify-center items-center animate-fade-left">
            <Lottie animationData={animation} />
          </div>
        </div>
      );
}