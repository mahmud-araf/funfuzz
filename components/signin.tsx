"use client";

import { useContext, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import SignIn_Context from "@/contexts/SignIn_Context";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "@/hooks/useAuth";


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
            toast.success(
                <div className="flex items-center gap-2">
                    <span>Sign In Successful.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            router.push("/");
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
        <>
            <div className="flex items-center justify-center min-h-screen bg-white p-4 sm:p-8 my-1">
                <div className="relative w-full max-w-md rounded-lg p-5 shadow-lg bg-[var(--third-bg)]">
                    <p className="text-title mt-5 text-center">
                        Login to your account
                    </p>
                    <p className="text-dimmed text-color mt-5 text-center text-sm">
                        Do not have an account yet?{" "}
                        <Button
                            variant="link"
                            className="text-orange-500"
                            onClick={() => router.push("/signup")}
                        >
                            Create account
                        </Button>
                    </p>
                    <Button
                        variant="link"
                        className="w-full flex items-center justify-center text-red-500 text-center"
                        onClick={() => 
                            router.push("/forgot_password")
                        }
                    >
                        Forget Password?
                    </Button>
                    <div className=" rounded-md p-6">
                        <input
                            type="email"
                            placeholder="you@gmail.com"
                            className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <div className="flex justify-center mt-6">
                            <Button type="submit" onClick={signInHandler}>
                                Sign in
                            </Button>
                        </div>

                    </div>
                </div>
                <ToastContainer />
            </div>
        </>
    );
}
