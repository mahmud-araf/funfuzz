"use client";

import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import SignIn_Context from "@/contexts/SignIn_Context";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "@/hooks/useAuth";
import { sriracha } from "@/lib/font";

export default function SignIn() {
    const router = useRouter();
    const signin_context = useContext(SignIn_Context);

    if (!signin_context) {
        throw new Error("SignIn_Context must be used within a SignIn_ContextProvider");
    }

    const { setSignIn } = signin_context;
    const { signIn } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function signInHandler() {
        const data = await signIn(email, password);
        console.log(data);

        if (data?.token && typeof window !== "undefined") {
            localStorage.setItem("token", "Bearer" + " " + data.token);
            localStorage.setItem("email", data.email);
            localStorage.setItem("role", data.role);
            toast.success(
                <div className="flex items-center gap-2">
                    <span>Sign In Successful.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            if(data.role === "ROLE_ADMIN") {
                router.push("/admin/dashboard/math-management");
            } else {
                router.push("/");
            }
        }
        else if (data?.type) {
            toast.error(
                <div className="flex items-center gap-2">
                    <span>{data?.message}</span>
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
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transform hover:scale-[1.01] transition-all duration-300">
                <h2 className={`${sriracha.className} text-3xl font-bold text-center text-[var(--sec-bg)] mb-6 border-b-2 border-[var(--button-2)] pb-2`}>
                    Log into your account
                </h2>
                
                <p className="text-center text-gray-600 mb-8">
                    Don't have an account yet?{" "}
                    <Button
                        variant="link"
                        className="text-[var(--button-1)] hover:text-[var(--button-3)] font-semibold"
                        onClick={() => router.push("/signup")}
                    >
                        Create account
                    </Button>
                </p>

                <div className="space-y-6">
                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <input
                            type="email"
                            placeholder="you@gmail.com"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    
                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <input
                            type="password"
                            placeholder="Password"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                </div>

                <Button
                    variant="link"
                    className="w-full text-orange-600 hover:text-orange-500 font-semibold mt-4"
                    onClick={() => router.push("/forgot_password")}
                >
                    Forgot Password?
                </Button>

                <div className="mt-8">
                    <Button
                        onClick={signInHandler}
                        className="w-full border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                    >
                        Sign In
                    </Button>
                </div>
            </div>
            <ToastContainer />
        </div>
    );
}