"use client";

import girl_animation from "@/lottie/girl_landing.json";
import boy_animation from "@/lottie/boy_landing.json";
import { sriracha, open_sans } from "@/lib/font";
import dynamic from "next/dynamic";
import { useContext, useEffect, useState } from "react";
import SignIn_Context from "@/contexts/SignIn_Context";
import Link from "next/link";
import { useTheme } from '@/contexts/ThemeContext';

const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function Landing() {
  const signin_context = useContext(SignIn_Context);
  const { theme } = useTheme();

  if (!signin_context) {
    throw new Error("SignIn_Context must be inside a Provider");
  }

  const { setSignIn, isSignIn } = signin_context;

  useEffect(() => {
    setSignIn(true);
  }, []);

  return (
    <div className="mt-10 bg-gradient-to-b from-white via-[#fef9f5] to-white w-full min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-4 md:px-8 lg:px-12 py-8 md:py-12 gap-6">
      <div className="w-full md:w-[50%] flex flex-col items-center md:items-start justify-center">
        <div className="space-y-6 w-full max-w-xl">
          <h1
            className={`${sriracha.className} text-center md:text-left tracking-wider text-4xl md:text-5xl lg:text-6xl text-[var(--p-bg)] font-bold animate-fade-up`}
          >
            FunFuzz
          </h1>
          <p
            className={`${open_sans.className} tracking-wide text-lg md:text-xl lg:text-2xl text-center md:text-left text-[var(--sec-bg)] animate-fade-up animation-delay-200`}
          >
            Where Learning Meets Adventure!
          </p>
          <p
            className={`${open_sans.className} tracking-wide text-base md:text-lg text-center md:text-left text-slate-600 animate-fade-up animation-delay-300`}
          >
            FunFuzz is an interactive learning platform where kids can sharpen
            their math and word skills, explore animals in augmented reality,
            and immerse themselves in creative storytelling adventures.
          </p>
          { !isSignIn && (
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
          )}
        </div>
      </div>
      <div className="w-full md:w-[45%] lg:w-[40%] flex justify-center items-center animate-fade-left">
        <Lottie 
          animationData={theme === 'girl' ? girl_animation : boy_animation} 
          className="max-w-[400px] w-full" 
        />
      </div>
    </div>
  );
}
