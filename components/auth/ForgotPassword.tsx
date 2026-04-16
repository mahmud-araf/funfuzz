"use client"

import { RiLockPasswordLine } from "react-icons/ri";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import emailsend from "@/lib/emailsend";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import useAuth from "@/hooks/useAuth";
import { sriracha } from "@/lib/font";

export default function ForgotPassword() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [resetCode, setResetCode] = useState("");
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const {forget_password, confirm_code} = useAuth();

    async function forgetPasswordHandler() {
        const randomFiveDigitNumber = Math.floor(10000 + Math.random() * 90000);

        if(email === "" || name === "") {
            toast.warning(
                <div className="flex items-center gap-2">
                    <span>Email or Name cannot be empty.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            )
            return;
        }

        try {
            const data = await forget_password(email, randomFiveDigitNumber);

            if (data?.type === "success") {
                toast.info(
                    <div className="flex items-center gap-2">
                        <span>A reset code has been sent to your email.</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                );
            }

            emailsend(email, name, `Your Reset Code is ${randomFiveDigitNumber}`);
            setIsDialogOpen(true)
        }
        catch (e) {
            console.error("Error occurred while sending reset code:", e);
            toast.error(
                <div className="flex items-center gap-2">
                    <span>Error occured while Sending the code. Please Try again Later.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            )
        }
    }

    async function confirmCodeHandler() {
        try {
            const data = await confirm_code(email, parseInt(resetCode));

            if (data?.type === "success") {
                toast.success(
                    <div className="flex items-center gap-2">
                        <span>Code confirmed.</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                );

                setIsDialogOpen(false);

                setTimeout(()=>{
                    router.push(`/reset_password?email=${email}`);
                },3000)
            }
            else {
                toast.warning(
                    <div className="flex items-center gap-2">
                        <span>Code is not correct. Try again.</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                )
            }
        }
        catch (e) {
            console.error("Error occurred while confirming code:", e);
            toast.error(
                <div className="flex items-center gap-2">
                    <span>Error occured while Confirming the code. Please Try again Later.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            )
        }
    }

    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-[var(--third-bg)] p-4 mt-10">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transform hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-2 mb-6 border-b-2 border-[var(--button-2)] pb-2">
                    <RiLockPasswordLine className="w-8 h-8 text-[var(--sec-bg)]" />
                    <h2 className={`${sriracha.className} text-3xl font-bold text-[var(--sec-bg)]`}>
                        Forgot Password
                    </h2>
                </div>

                <p className="text-center text-gray-600 mb-8">
                    Enter your email address & name to reset your password
                </p>

                <div className="space-y-6">
                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            placeholder="you@email.com"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            placeholder="Your name"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={e => setName(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-between gap-4 mt-8">
                        <Button
                            type="button"
                            onClick={() => router.push("/signin")}
                            className="flex-1 border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                        >
                            Back
                        </Button>
                        <Button
                            type="button"
                            onClick={() => forgetPasswordHandler()}
                            className="flex-1 border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                        >
                            Send Code
                        </Button>
                    </div>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                    </DialogTrigger>
                    <DialogContent className="bg-white p-6 rounded-2xl">
                        <DialogTitle className={`${sriracha.className} text-2xl font-bold text-[var(--sec-bg)] mb-4`}>
                            Confirm Reset Code
                        </DialogTitle>
                        <DialogDescription className="text-gray-600 mb-6">
                            Enter the code that we sent to your email.
                        </DialogDescription>
                        <div className="space-y-4">
                            <input
                                type="text"
                                placeholder="Reset Code"
                                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                                onChange={e => setResetCode(e.target.value)}
                            />
                            <Button
                                onClick={confirmCodeHandler}
                                className="w-full border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                            >
                                Confirm Code
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
                <ToastContainer />
            </div>
        </div>
    )
}