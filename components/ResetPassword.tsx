"use client"
import { useState } from "react";
import { MdOutlineLockReset } from "react-icons/md";
import { Button } from "./ui/button";
import { useRouter, useSearchParams, } from "next/navigation";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useAuth from "@/hooks/useAuth";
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
        <div className="w-full h-screen flex flex-col justify-center items-center bg-white">
            <div className="w-[90%] md:w-[60%] h-[60%] bg-[var(--third-bg)] rounded-lg shadow-lg flex flex-col justify-center items-center">
                <div className="w-full flex justify-start items-center">
                    <MdOutlineLockReset className="w-6 h-6 text-[var(--sec-bg)] ml-3 mb-2 mr-3" />
                    <h1 className="mb-2 text-2xl text-[var(--sec-bg)]">Reset Password</h1>
                </div>
                <p className="text-orange-500 my-2">Enter your new password:</p>
                <input type="password" placeholder="New Password" className="w-5/6 md:w-4/6 p-2 my-2 border-2 border-gray-500 rounded-md" onChange={e => setPassword(e.target.value)} />
                <p className="text-orange-500 my-2">Confirm your new password:</p>
                <input type="password" placeholder="Confirm Password" className="w-5/6 md:w-4/6 p-2 my-2 border-2 border-gray-500 rounded-md" onChange={e => setConfirmPassword(e.target.value)} />
                <div className="flex justify-between items-center w-5/6 md:w-4/6">
                    <Button className="w-auto bg-red-800 text-md xl:text-lg text-white p-2 mt-5" onClick={() => {
                        router.push("/signin");
                    }
                    }>Back</Button>
                    <Button className="w-auto bg-[var(--sec-bg)] text-md xl:text-lg text-white p-2 mt-5" onClick={resetPasswordHandler}>Reset Password</Button>
                </div>
            </div>
            <ToastContainer />
        </div>
    )
};
