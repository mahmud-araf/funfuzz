"use client";

import animation from '@/lottie/baby_welcoming.json';
import { sriracha, open_sans } from '@/lib/font';
import dynamic from 'next/dynamic';
import { useContext, useEffect } from 'react';
import SignIn_Context from '@/contexts/SignIn_Context';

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
        <div className="bg-white w-full min-h-screen flex flex-col-reverse gap-6 md:flex-row justify-end md:justify-center items-center md:items-start my-1">
          <div className="w-full  md:w-[50%] flex flex-col items-center justify-center self-stretch">
            <p className={`${sriracha.className} tracking-wider text-nowrap text-3xl md:text-4xl lg:text-5xl text-[var(--p-bg)] font-bold`}>
              FunFizz
            </p>
            <p className={`${open_sans.className} tracking-wider text-lg md:text-xl lg:text-2xl text-wrap text-center p-1 text-[var(--sec-bg)]`}>
              FunFizz is an interactive learning platform where kids can sharpen their math and word skills, explore animals in augmented reality, and immerse themselves in creative storytelling adventures. It’s a fun, educational space designed to inspire young minds!
            </p>
          </div>
          <div className="w-[80%] h-[80%] md:w-[35%] md:h-[35%] lg:w-[40%] lg:h-[40%] mt-5 md:mt-0 flex justify-center items-center">
            <Lottie animationData={animation} />
          </div>
        </div>
      );
}