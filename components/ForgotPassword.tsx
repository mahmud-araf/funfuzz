"use client"

import { RiLockPasswordLine } from "react-icons/ri";
import { Button } from "./ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import emailsend from "@/lib/emailsend";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import useAuth from "@/hooks/useAuth";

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
        <div className="w-[90%] md:w-[60%] h-[60%] bg-[var(--third-bg)] rounded-lg shadow-lg flex flex-col items-center justify-center">
            <div className="w-full flex justify-start items-center p-4">
                <RiLockPasswordLine className="w-6 h-6 text-[var(--sec-bg)] ml-2 mb-2 mr-2" />
                <h1 className="text-[var(--sec-bg)] text-xl font-semibold ml-2 mb-2">Forget Password</h1>
            </div>
            <p className="text-slate-500 text-xs md:text-lg font-semibold text-nowrap p-1 mb-4">Enter your email address & name to reset your password</p>
            <input type="email" placeholder="Email" className="w-5/6 md:w-4/6 p-2 my-3 border-2 border-gray-500 rounded-md" onChange={e => setEmail(e.target.value)} />
            <input type="text" placeholder="Name" className="w-5/6 md:w-4/6 p-2 my-3 border-2 border-gray-500 rounded-md" onChange={e => setName(e.target.value)} />
            <div className="flex justify-between items-center mt-6 w-5/6 md:w-4/6">
                <Button className="w-auto bg-red-800 text-sm xl:text-lg text-white p-4 mb-10" onClick={() => {
                    router.push("/signin");
                }
                }>Back</Button>
                <Button className="w-auto bg-[var(--sec-bg)] text-sm xl:text-lg text-white mb-10" onClick={forgetPasswordHandler}>Sent Code</Button>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                </DialogTrigger>
                <DialogContent>
                    <DialogTitle>Confirm Reset code</DialogTitle>
                    <DialogDescription>
                        Write the code that we sent you on your email.
                    </DialogDescription>
                    <div className="flex flex-col items-center justify-center">
                        <input type="text" placeholder="Reset Code" className="w-4/6 p-2 my-3 border-2 border-gray-500 rounded-md" onChange={e => setResetCode(e.target.value)} />
                        <Button className="bg-[var(--sec-bg)] text-lg xl:text-xl text-white mb-10" onClick={confirmCodeHandler}>Confirm</Button>
                    </div>

                </DialogContent>
            </Dialog>
            <ToastContainer />
        </div>
    )
}