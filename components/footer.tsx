"use client";

import { FaFacebook, FaGit, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { sriracha } from "@/lib/font";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-[var(--footer-1)] to-[var(--footer-2)] shadow-lg mt-5 rounded-t-3xl border-t-2 border-pink-200">
            <div className="flex flex-col gap-6 w-full max-w-screen-xl mx-auto p-6 md:py-10 overflow-x-hidden">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
                    <div className="flex flex-col items-center justify-center group cursor-pointer">
                        <div className="relative">
                            <img src='/logo.png' className="w-16 h-16 rounded-full transition-transform duration-300 group-hover:scale-110" alt="FunFuzz Logo" />
                            <div className="absolute inset-0 rounded-full bg-[var(--button-2)] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                        </div>
                        <span className={`self-center text-[var(--sec-bg)] text-xl font-bold whitespace-nowrap mt-2 ${sriracha.className}`}>
                            FunFuzz
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-start">
                        <h1 className="text-[var(--sec-bg)] text-xl font-bold mb-4">
                            Quick Access
                        </h1>
                        <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-3 text-sm">
                            <li>
                                <a href="/" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="/math_difficulty" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Math Practice
                                </a>
                            </li>
                            <li>
                                <a href="/word_practice" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Word Practice
                                </a>
                            </li>
                            <li>
                                <a href="/ar_animal" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    AR Animals
                                </a>
                            </li>
                            <li>
                                <a href="/story_telling" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Story Telling
                                </a>
                            </li>
                            <li>
                                <a href="/signup" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Sign Up
                                </a>
                            </li>
                            <li>
                                <a href="/signin" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Sign In
                                </a>
                            </li>
                            <li>
                                <a href="/profile" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300">
                                    Profile
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col items-center justify-start">
                        <h1 className="text-[var(--sec-bg)] text-xl font-bold mb-4">
                            Connect With Us
                        </h1>
                        <div className="flex items-center text-2xl md:text-3xl gap-6">
                            <a href="#" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] transition-colors duration-300 transform hover:scale-110">
                                <FaFacebook />
                            </a>
                            <a href="#" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] transition-colors duration-300 transform hover:scale-110">
                                <FaInstagram />
                            </a>
                            <a href="#" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] transition-colors duration-300 transform hover:scale-110">
                                <FaLinkedin />
                            </a>
                            <a href="#" className="text-[var(--sec-bg)] hover:text-[var(--button-1)] transition-colors duration-300 transform hover:scale-110">
                                <FaGithub />
                            </a>
                        </div>
                    </div>
                </div>
                
                <div className="w-full border-t border-[var(--sec-bg)] opacity-20 my-4"></div>
                
                <div className="flex items-center justify-center text-sm font-medium">
                    <span className="text-[var(--sec-bg)] text-center">
                        © 2024 <a href="#" className="hover:text-[var(--button-1)] transition-colors duration-300">FunFuzz</a>. All Rights Reserved.
                    </span>
                </div>
            </div>
        </footer>
    );
}
