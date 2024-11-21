"use client";
import { CiMail } from "react-icons/ci";
import { useEffect, useState } from "react";
import { open_sans, sriracha } from "@/lib/font";

export default function Footer() {
    return (
        <footer className="bg-[#fde7e9] rounded-lg shadow dark:bg-gray-900 m-4">
            <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
            <div className="w-full max-w-screen-xl mx-auto p-4 md:py-8">
                <div className="sm:flex sm:items-center sm:justify-between">
                    <a
                        href="/"
                        className="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse"
                    >
                        <img
                            src="/logo.png"
                            alt="logo"
                            className="cursor-pointer w-[3rem] h-[3rem] md:w-[4rem] md:h-[4rem] mx-4 rounded-full"
                        />
                        <span
                            className={`self-center text-2xl font-semibold whitespace-nowrap dark:text-white ${sriracha.className}`}
                        >
                            FunFizz
                        </span>
                    </a>

                    <ul className="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
                        {/* <li>
                            <a
                                href="#"
                                className="hover:underline me-4 md:me-6"
                            >
                                About
                            </a>
                        </li> */}
                        <li>
                            <span className="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
                                {"	"}©
                                <a href="#" className="hover:underline">
                                    FunFizz
                                </a>
                                . All Rights Reserved.
                            </span>
                        </li>
                    </ul>
                </div>
                {/* <hr className="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" /> */}
            </div>
        </footer>
    );
}
