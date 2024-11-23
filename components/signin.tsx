"use client";

import React, { useContext, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";
import SignIn_Context from "@/contexts/SignIn_Context";

export default function SignIn() {
    const router = useRouter();

    const { toast } = useToast();

    const signin_context = useContext(SignIn_Context);

    if (!signin_context) {
        throw new Error("SignIn_Context must be used within a SignIn_ContextProvider");
    }

    const {setSignIn} = signin_context;

    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    async function signInHandler() {
        const input = {
            email: email,
            password: password,
        };
        const response = await fetch(`${ENDPOINT}/auth/signin`, {
            method: "POST",
            body: JSON.stringify(input),
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await response.json();

        console.log(data);

        if (data?.email) {
            localStorage.setItem("token", "Bearer" + " " + data.token);
            // localStorage.setItem("id", data.id);
            localStorage.setItem("email", data.email);
            router.push("/");
        } else {
            toast({
                title: "ERROR occured while logging in",
                description: data?.message ?? "Some Error Occured",
            });
        }
    }

    useEffect(() => {   
        setSignIn(false);
    }, []); 

    return (
        <>
            <div className="flex items-center justify-center min-h-screen bg-white p-4 sm:p-8">
                <div className="relative w-full max-w-md rounded-lg p-5 shadow-lg bg-[#fdf1fc]">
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
                        <Toaster />
                    </div>
                </div>
            </div>
        </>
    );
}
