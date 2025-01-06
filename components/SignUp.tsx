"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";   

// import animation from "@/lottie/bird.json";
// import dynamic from "next/dynamic";

// const Lottie = dynamic(() => import("lottie-react"), { ssr: false });

export default function SignUp() {

    const router = useRouter();

    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    // const [isHovered, setIsHovered] = useState(false);
    async function signupHandler() {
        const input = {
            name: name,
            email: email,
            password: password,
            phone: phone,
            address: address,
        };

        const response = await fetch(`${ENDPOINT}/auth/signup`, {
            method: "POST",
            body: JSON.stringify(input),
            headers: {
                "Content-Type": "application/json",
            },
        });
        const data = await response.json();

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
            },2000);

        } else {
            toast.error(
                <div className="flex items-center gap-2">
                    <span>{data?.message?data?.message:"Sign Up Failed. Try Again Later"}</span>
                </div>,
                {
                    position: "bottom-right", 
                    autoClose: 3000,    
                }
            );
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-white p-4 sm:p-8 my-1">
            <div
                className="relative w-full max-w-md rounded-lg p-6 shadow-lg bg-[#fdf1fc]"
            // onMouseEnter={() => setIsHovered(true)}
            // onMouseLeave={() => setIsHovered(false)}
            >
                {/* <div
                    className={`absolute w-32 h-32 z-10 transform transition-all duration-1000 ease-in-out ${
                        isHovered
                            ? "translate-x-0 translate-y-0"
                            : "-translate-x-full translate-y-0"
                    }`}
                >
                    <Lottie animationData={animation} loop autoplay />
                </div> */}
                <p className="text-title mt-5 text-center">
                    Create a new account
                </p>
                <p className="text-dimmed text-color mt-5 text-center text-sm">
                    Already have an account yet?{" "}
                    <Button
                        variant="link"
                        className="text-orange-500"
                        onClick={() => router.push("/signin")}
                    >
                        Sign in
                    </Button>
                </p>
                <form>
                    <div className="rounded-md p-6 max-w-4xl mx-auto">
                        <div className="flex flex-col md:flex-row md:-mx-4">
                            {/* Left Column */}
                            <div className="w-full md:w-1/2 px-0 md:px-4">
                                <label className="text-color mb-2 text-sm font-semibold">
                                    Username
                                </label>
                                <br />
                                <input
                                    type="text"
                                    className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                    placeholder="Your name"
                                    required
                                    onChange={(e) => setName(e.target.value)}
                                />

                                <label className="text-color mb-2 text-sm font-semibold">
                                    Email
                                </label>
                                <br />
                                <input
                                    type="email"
                                    className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                    placeholder="you@email.com"
                                    required
                                    onChange={(e) => setEmail(e.target.value)}
                                />

                                <label className="md:hidden text-color mb-2 text-sm font-semibold">
                                    Phone
                                </label>
                                <br />
                                <input
                                    type="tel"
                                    className="md:hidden input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                    placeholder="Your phone number"
                                    required
                                    onChange={(e) => setPhone(e.target.value)}
                                />
                            </div>

                            {/* Right Column */}
                            <div className="w-full md:w-1/2 px-0 md:px-4">
                                <label className="text-color mb-2 text-sm font-semibold">
                                    Password
                                </label>
                                <br />
                                <input
                                    type="password"
                                    className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                    placeholder="Your password"
                                    required
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                                <label className="text-color mb-2 text-sm font-semibold">
                                    Address
                                </label>
                                <br />
                                <input
                                    type="text"
                                    className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                    placeholder="Your address"
                                    required
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>


                        </div>

                        <label className="hidden md:block text-color text-sm font-semibold">
                            Phone
                        </label>
                        <input
                            type="tel"
                            className="hidden md:block input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                            placeholder="Your phone number"
                            required
                            onChange={(e) => setPhone(e.target.value)}
                        />

                        <div className="flex justify-center mt-6">
                            <Button type="submit" onClick={signupHandler}>
                                Create
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
            <ToastContainer
                position="bottom-left"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
        </div>
    );
}
