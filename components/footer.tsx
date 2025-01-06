"use client";

import { FaFacebook, FaGit, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { sriracha } from "@/lib/font";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-r from-[var(--footer-1)] to-[var(--footer-2)] shadow-xl mt-5 rounded-t-xl">
            <div className="flex flex-col gap-4 w-full max-w-screen-xl mx-auto p-4 md:py-8 overflow-x-hidden ">
                <div className="flex justify-between items-center">
                    <div className="flex flex-col items-center justify-center">
                        <img src='/logo.png' className="w-[3rem] h-[rem] rounded-full" />
                        <span
                            className={`self-center text-slate-700 text-lg font-bold whitespace-nowrap ${sriracha.className}`}
                        >
                            FunFuzz
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-start">
                        <h1 className="text-slate-700 text-lg font-bold ">
                            Quick Access
                        </h1>
                        <ul className="grid grid-cols-2 md:grid-cols-8 gap-4 text-sm mt-4 ">
                            <li>
                                <a
                                    href="/"
                                    className="text-slate-500 hover:underline"
                                >
                                    Home
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/math_practice"
                                    className="text-slate-500 hover:underline"
                                >
                                    Math Practice
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/word_practice"
                                    className="text-slate-500 hover:underline"
                                >
                                    Word Practice
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/ar_animal"
                                    className="text-slate-500 hover:underline"
                                >
                                    AR Animals
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/story_telling"
                                    className="text-slate-500 hover:underline"
                                >
                                    Story Telling
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/signup"
                                    className="text-slate-500 hover:underline"
                                >
                                    Sign Up
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/signin"
                                    className="text-slate-500 hover:underline"
                                >
                                    Sign In
                                </a>
                            </li>
                            <li>
                                <a
                                    href="/profile"
                                    className="text-slate-500 hover:underline"
                                >
                                    Profile
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="flex flex-col items-center justify-start self-start gap-4">
                        <h1 className="text-slate-700 text-lg font-bold">
                            Socials
                        </h1>
                        <div className="flex flex-col md:flex-row items-center text-xl md:text-3xl gap-2 md:gap-5">
                            <FaFacebook className="text-slate-500 " />
                            <FaInstagram className="text-slate-500 " />
                            <FaLinkedin className="text-slate-500 " />
                            <FaGithub className="text-slate-500 " />
                        </div>


                    </div>


                </div>
                <ul className="flex flex-wrap items-center justify-center text-sm font-medium mt-4 sm:mb-0">
                    <li>
                        <span className="block text-sm text-slate-900 sm:text-center dark:text-gray-400">
                            {"	"}©
                            <a href="#" className="hover:underline">
                                FunFuzz
                            </a>
                            . All Rights Reserved.
                        </span>
                    </li>
                </ul>
            </div>
        </footer>
    );
}
