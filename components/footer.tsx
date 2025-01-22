"use client";

import { FaFacebook, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { sriracha } from "@/lib/font";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useDiv } from "@/contexts/Div_Context";

export default function Footer() {
    const [isAdmin, setIsAdmin] = useState(false);
    const pathname = usePathname();

    const { setActiveDiv, setPreviousDiv } = useDiv();
    useEffect(() => {
        const role = localStorage.getItem("role");
        if (role === "ROLE_ADMIN") {
            setIsAdmin(true);
        } else {
            setIsAdmin(false);
        }
    }, [pathname]);

    return (
        <footer
            className={`shadow-lg mt-5 rounded-t-3xl border-t-2 ${
                isAdmin
                    ? "bg-[var(--admin-bg-primary)] border-[var(--admin-border)]"
                    : "bg-gradient-to-r from-[var(--footer-1)] to-[var(--footer-2)] border-[var(--sec-bg)]"
            }`}
        >
            <div className="flex flex-col gap-6 w-full max-w-screen-xl mx-auto p-6 md:py-10 overflow-x-hidden">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 md:gap-4">
                    <div className="flex flex-col items-center justify-center group cursor-pointer">
                        <div className="relative">
                            <Image
                                src="/logo.png"
                                width={64}
                                height={64}
                                className="rounded-full transition-transform duration-300 group-hover:scale-110"
                                alt="FunFuzz Logo"
                            />
                            <div
                                className={`absolute inset-0 rounded-full ${
                                    isAdmin
                                        ? "bg-[var(--admin-accent)]"
                                        : "bg-[var(--button-2)]"
                                } opacity-0 group-hover:opacity-20 transition-opacity duration-300`}
                            ></div>
                        </div>
                        <span
                            className={`self-center ${
                                isAdmin
                                    ? "text-[var(--admin-text-primary)]"
                                    : "text-[var(--sec-bg)]"
                            } text-xl font-bold whitespace-nowrap mt-2 ${sriracha.className}`}
                        >
                            FunFuzz
                        </span>
                    </div>

                    <div className="flex flex-col items-center justify-start">
                        <h1
                            className={`${
                                isAdmin
                                    ? "text-[var(--admin-text-primary)]"
                                    : "text-[var(--sec-bg)]"
                            } text-xl font-bold mb-4`}
                        >
                            Quick Access
                        </h1>
                        <ul className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-3 text-sm">
                            {isAdmin ? (
                                <>
                                    <li>
                                        <Link
                                            href="/admin/dashboard/math-management"
                                            className="text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)] hover:underline transition-colors duration-300"
                                        >
                                            Math Management
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/admin/dashboard/ar-management"
                                            className="text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)] hover:underline transition-colors duration-300"
                                        >
                                            AR Management
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/admin/dashboard/word-practice-management"
                                            className="text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)] hover:underline transition-colors duration-300"
                                        >
                                            Word Management
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/admin/dashboard/user-management"
                                            className="text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)] hover:underline transition-colors duration-300"
                                        >
                                            User Management
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <>
                                    <li>
                                        <Link
                                            href="/"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                        >
                                            Home
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/math_difficulty"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                            onClick={() => {
                                                setActiveDiv("mathPractice");
                                                setPreviousDiv("mathPractice");
                                            }}
                                        >
                                            Math Practice
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/word_practice"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                            onClick={() => {
                                                setActiveDiv("wordPractice");
                                                setPreviousDiv("wordPractice");
                                            }}
                                        >
                                            Word Practice
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/ar_animal"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                            onClick={() => {
                                                setActiveDiv("arAnimal");
                                                setPreviousDiv("arAnimal");
                                            }}
                                        >
                                            AR Animals
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/story_telling"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                            onClick={() => {
                                                setActiveDiv("storyTelling");
                                                setPreviousDiv("storyTelling");
                                            }}
                                        >
                                            Story Telling
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/signup"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                        >
                                            Sign Up
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/signin"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                        >
                                            Sign In
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="/profile"
                                            className="text-[var(--sec-bg)] hover:text-[var(--button-1)] hover:underline transition-colors duration-300"
                                        >
                                            Profile
                                        </Link>
                                    </li>
                                </>
                            )}
                        </ul>
                    </div>

                    <div className="flex flex-col items-center justify-start">
                        <h1
                            className={`${
                                isAdmin
                                    ? "text-[var(--admin-text-primary)]"
                                    : "text-[var(--sec-bg)]"
                            } text-xl font-bold mb-4`}
                        >
                            Connect With Us
                        </h1>
                        <div className="flex items-center text-2xl md:text-3xl gap-6">
                            <a
                                href="#"
                                className={`${
                                    isAdmin
                                        ? "text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)]"
                                        : "text-[var(--sec-bg)] hover:text-[var(--button-1)]"
                                } transition-colors duration-300 transform hover:scale-110`}
                            >
                                <FaFacebook />
                            </a>
                            <a
                                href="#"
                                className={`${
                                    isAdmin
                                        ? "text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)]"
                                        : "text-[var(--sec-bg)] hover:text-[var(--button-1)]"
                                } transition-colors duration-300 transform hover:scale-110`}
                            >
                                <FaInstagram />
                            </a>
                            <a
                                href="#"
                                className={`${
                                    isAdmin
                                        ? "text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)]"
                                        : "text-[var(--sec-bg)] hover:text-[var(--button-1)]"
                                } transition-colors duration-300 transform hover:scale-110`}
                            >
                                <FaLinkedin />
                            </a>
                            <a
                                href="#"
                                className={`${
                                    isAdmin
                                        ? "text-[var(--admin-text-primary)] hover:text-[var(--admin-accent)]"
                                        : "text-[var(--sec-bg)] hover:text-[var(--button-1)]"
                                } transition-colors duration-300 transform hover:scale-110`}
                            >
                                <FaGithub />
                            </a>
                        </div>
                    </div>
                </div>

                <div
                    className={`w-full border-t ${
                        isAdmin
                            ? "border-[var(--admin-border)]"
                            : "border-[var(--sec-bg)]"
                    } opacity-20 my-4`}
                ></div>

                <div className="flex items-center justify-center text-sm font-medium">
                    <span
                        className={`${
                            isAdmin
                                ? "text-[var(--admin-text-primary)]"
                                : "text-[var(--sec-bg)]"
                        } text-center`}
                    >
                        © 2024{" "}
                        <a
                            href="#"
                            className={`${
                                isAdmin
                                    ? "hover:text-[var(--admin-accent)]"
                                    : "hover:text-[var(--button-1)]"
                            } transition-colors duration-300`}
                        >
                            FunFuzz
                        </a>
                        . All Rights Reserved.
                    </span>
                </div>
            </div>
        </footer>
    );
}