"use client";

import React, { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { Toaster } from "@/components/ui/toaster";

export default function SignUp() {
    const router = useRouter();

    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

    const { toast } = useToast();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [image, setImage] = useState("");
    const [isImage, setIsImage] = useState<boolean>(false);

    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleImageUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        // if (event.target.files && event.target.files.length > 0) {
        //     const file = event.target.files[0];
        //     setIsImage(true);
        //     try {
        //         const binaryData = await FileToBase64(file);
        //         setImage(binaryData);
        //     } catch (error) {
        //         console.error("Error converting file to binary:", error);
        //         toast({
        //             title: "Error",
        //             description: "Could not process the image file.",
        //             variant: "destructive",
        //         });
        //     }
        // } else {
        //     setIsImage(false);
        //     setImage("");
        // }
    };

    async function signupHandler() {
        const input = {
            name: name,
            email: email,
            password: password,
            role: "USER",
            image: image,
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

        if (data?.detail && data?.detail === "Success") {
            toast({
                title: "Signup Successful",
                description: "Your account has been created successfully",
            });

            router.push("/signin");
        } else {
            toast({
                title: "Signup Failed",
                description:
                    data?.detail ?? "Failed to create account. Try again Later",
            });
        }
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-blue-50 p-4 sm:p-8">
            <div className="absolute flex items-center justify-center">
                <div
                    className="mt-5 rounded-lg p-10 shadow-lg"
                    style={{ backgroundColor: "#FFF" }}
                >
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
                        <div className="rounded-md p-6">
                            <label className="text-color mb-2 text-sm font-semibold">
                                Username
                            </label>
                            <br />
                            <input
                                type="text"
                                className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                placeholder="your name"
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
                                placeholder="you@gmail.com"
                                required
                                onChange={(e) => setEmail(e.target.value)}
                            />

                            <label className="text-color mb-2 text-sm font-semibold">
                                Password
                            </label>
                            <br />
                            <input
                                type="password"
                                className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                                placeholder="Your password"
                                required
                                onChange={(e) => setPassword(e.target.value)}
                            />

                            <p className="text-white text-md p-1">
                                {isImage
                                    ? "Profile Picture Selected"
                                    : "Select Profile Picture"}
                            </p>
                            {isImage && (
                                <img
                                    src={image}
                                    className="w-20 h-20 rounded-full"
                                />
                            )}
                            <input
                                type="file"
                                placeholder="Profile Picture"
                                className="w-auto my-8 text-sm"
                                onChange={handleImageUpload}
                            />
                            <div className="flex justify-center mt-6">
                                <Button type="submit" onClick={signupHandler}>
                                    Create
                                </Button>
                            </div>
                            <Toaster />
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
