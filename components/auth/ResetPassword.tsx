"use client"
import { useState } from "react";
import { MdOutlineLockReset } from "react-icons/md";
import { Button } from "../ui/button";
import { useRouter, useSearchParams } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "@/hooks/useAuth";
import { sriracha } from "@/lib/font";

export default function ResetPassword() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const email = searchParams.get("email");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const {reset_password} = useAuth();

    async function resetPasswordHandler() {
        if (password !== confirmPassword) {
            toast.error(
                <div className="flex items-center gap-2">
                    <span>Passwords do not match.</span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            )
        }
        else {
            try {
                if (email) {
                    const data = await reset_password(email, password);
                    if (data?.type === "success") {
                        toast.success(
                            <div className="flex items-center gap-2">
                                <span>Password Reset Successful.</span>
                            </div>,
                            {
                                position: "bottom-right",
                                autoClose: 3000,
                            }
                        );
                        setTimeout(() => {
                                router.push("/signin");
                            }, 3000);
                    } else {
                        toast.error(
                            <div className="flex items-center gap-2">
                                <span>Password Reset Failed. Try again later.</span>
                            </div>,
                            {
                                position: "bottom-right",
                                autoClose: 3000,
                            }
                        );
                    }
                } else {
                    toast.error(
                        <div className="flex items-center gap-2">
                            <span>Email is required to reset password.</span>
                        </div>,
                        {
                            position: "bottom-right",
                            autoClose: 3000,
                        }
                    );
                }
            }
            catch (e) {
                console.error("Error occurred while resetting password:", e);
                toast.error(
                    <div className="flex items-center gap-2">
                        <span>Error occured while Resetting the Password. Please Try again Later.</span>
                    </div>,
                    {
                        position: "bottom-right",
                        autoClose: 3000,
                    }
                )
            }
        }
    }

    return (
        <div className="w-full min-h-screen flex items-center justify-center bg-[var(--third-bg)] p-4 mt-10">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 transform hover:scale-[1.01] transition-all duration-300">
                <div className="flex items-center gap-2 mb-6 border-b-2 border-[var(--button-2)] pb-2">
                    <MdOutlineLockReset className="w-8 h-8 text-[var(--sec-bg)]" />
                    <h2 className={`${sriracha.className} text-3xl font-bold text-[var(--sec-bg)]`}>
                        Reset Password
                    </h2>
                </div>

                <form className="space-y-6">
                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                            New Password
                        </label>
                        <input
                            type="password"
                            placeholder="Enter your new password"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <div className="transform hover:scale-[1.02] transition-all duration-300">
                        <label className="block text-[var(--sec-bg)] font-semibold mb-2">
                            Confirm Password
                        </label>
                        <input
                            type="password"
                            placeholder="Confirm your new password"
                            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--button-2)] focus:border-transparent outline-none transition-all duration-300"
                            onChange={e => setConfirmPassword(e.target.value)}
                        />
                    </div>

                    <div className="flex justify-between gap-4 mt-8">
                        <Button
                            onClick={() => router.push("/signin")}
                            className="flex-1 border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                        >
                            Back
                        </Button>
                        <Button
                            onClick={resetPasswordHandler}
                            className="flex-1 border-2 border-[var(--button-1)] text-[var(--button-1)] font-bold bg-transparent hover:bg-[var(--button-1)] hover:text-white text-md px-4 py-2 rounded-lg transform hover:scale-105 duration-300"
                        >
                            Reset Password
                        </Button>
                    </div>
                </form>
            </div>
            <ToastContainer />
        </div>
    );
}
