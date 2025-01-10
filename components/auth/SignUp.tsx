"use client";

import React, { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";   
import useAuth from "@/hooks/useAuth";
import SignIn_Context from "@/contexts/SignIn_Context";
import { sriracha } from "@/lib/font";

export default function SignUp() {
    const router = useRouter();
    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");

    const { signUp } = useAuth();
    const signin_context = useContext(SignIn_Context);

    if (!signin_context) {
        throw new Error("SignIn_Context must be used within a SignIn_ContextProvider");
    }

    const { setSignIn } = signin_context;

    async function signupHandler() {
        // Check for empty fields
        if (!name || !email || !password || !phone || !address) {
            toast.warning(
                <div className="flex items-center gap-2">
                    <span>All fields are required. Please fill in all the information.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            return;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.warning(
                <div className="flex items-center gap-2">
                    <span>Please enter a valid email address.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            return;
        }

        // Phone validation (basic)
        const phoneRegex = /^\d{10,}$/;
        if (!phoneRegex.test(phone.replace(/[^0-9]/g, ''))) {
            toast.warning(
                <div className="flex items-center gap-2">
                    <span>Please enter a valid phone number (at least 10 digits).</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            return;
        }

        // Password validation (at least 6 characters)
        if (password.length < 6) {
            toast.warning(
                <div className="flex items-center gap-2">
                    <span>Password must be at least 6 characters long.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            return;
        }

        const data = await signUp(name, email, password, phone, address);
        console.log(data);

        if (data?.type && data?.type === "success") {
            toast.success(
                <div className="flex items-center gap-2">
                    <span>Your Account Created Successfully!</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );

            setTimeout(() => {
                router.push("/signin");
            }, 2000);
        } else {
            toast.error(
                <div className="flex items-center gap-2">
                    <span>{data?.message ? data?.message : "Sign Up Failed. Try Again Later"}</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
        }
    }

    useEffect(() => {
        if (typeof setSignIn === "function") {
            setSignIn(false);
        }
    }, [setSignIn]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--third-bg)] p-4">
            <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 transform hover:scale-[1.01] transition-all duration-300">
                <h2 className={`${sriracha.className} text-3xl font-bold text-center text-[var(--sec-bg)] mb-6 border-b-2 border-[var(--button-2)] pb-2`}>
                    Create Your Account
                </h2>
                
                <p className="text-center text-gray-600 mb-8">
                    Already have an account?{" "}
                    <Button
                        variant="link"
                        className="text-[var(--button-1)] hover:text-[var(--button-2)] font-semibold"
                        onClick={() => router.push("/signin")}
                    >
                        Sign in
                    </Button>
                </p>

                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div className="space-y-4">
                            <div className="transform hover:scale-[1.02] transition-all duration-300">
                                <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                                    placeholder="Your name"
                                    required
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="transform hover:scale-[1.02] transition-all duration-300">
                                <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                                    placeholder="you@email.com"
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-4">
                            <div className="transform hover:scale-[1.02] transition-all duration-300">
                                <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                                    placeholder="Your password"
                                    required
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            <div className="transform hover:scale-[1.02] transition-all duration-300">
                                <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                                    Address
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                                    placeholder="Your address"
                                    required
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Full Width Phone Field */}
                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                            Phone
                        </label>
                        <input
                            type="tel"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            placeholder="Your phone number"
                            required
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </div>

                    <div className="mt-8">
                        <Button
                            onClick={signupHandler}
                            className="w-full border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                        >
                            Create Account
                        </Button>
                    </div>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}