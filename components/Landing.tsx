
"use client";

import Lottie from 'lottie-react';
import animation from '@/lottie/baby_welcoming.json';
import { sriracha, open_sans } from '@/lib/font';

export default function Landing() {
    return (
        <div className="bg-white w-full min-h-screen flex flex-col-reverse gap-6 md:flex-row justify-end md:justify-center items-center my-1 flex-grow">
          <div className="w-full  md:w-[50%] flex flex-col items-center justify-center">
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