"use client";
import { useContext, useEffect, useState } from "react";
import { BiMath } from "react-icons/bi";
import { LuWholeWord } from "react-icons/lu";
import { FaPaw } from "react-icons/fa";
import { FaBookOpen } from "react-icons/fa";
import { Button } from "./ui/button";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { usePathname, useRouter } from "next/navigation";
import Div_Context from "@/contexts/Div_Context";
import { open_sans, sriracha } from "@/lib/font";
import SignIn_Context from "@/contexts/SignIn_Context";
import AR_Context from "@/contexts/AR_Context";
import useProfile from "@/hooks/useProfile";

export default function NavBar() {

    const router = useRouter();
    const pathName = usePathname();
    const path = pathName.split("/").pop();

    const div_context = useContext(Div_Context);

    const signin_context = useContext(SignIn_Context);

    const ar_animal_context = useContext(AR_Context);

    const { getProfile } = useProfile();

    if (!div_context) {
        throw new Error(
            "Div_Context must be used within a Div_ContextProvider"
        );
    }

    if (!signin_context) {
        throw new Error(
            "SignIn_Context must be used within a SignIn_ContextProvider"
        );
    }

    if (!ar_animal_context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    if (!ar_animal_context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { signin } = signin_context;

    const { div,setDiv } = div_context;

    const { setAR_Animal } = ar_animal_context;


    const [isOpen, setIsOpen] = useState(false);
    const [activeDiv, setActiveDiv] = useState<string | null>(null);
    const [isSignedIn, setIsSignedIn] = useState(false);
    const [name, setName] = useState("");
    const [img, setImg] = useState("");

    useEffect(() => {
        if(pathName === "/"){
            setActiveDiv("");
            setDiv("");
        }
        else if(!activeDiv && div)
        {
            setActiveDiv(div);
        }
    },[pathName]);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const handleDivClick = (divName: string) => {
        setActiveDiv(divName);
    };

    useEffect(() => {
        if (pathName !== "/" && pathName !== "/signin" && pathName !== "/signup" && pathName !== "/forgot_password" && pathName !== "/reset_password") {
            let token = typeof window !== undefined ? localStorage.getItem("token") : "";
            if (!token) {
                router.push("/signin");
                setActiveDiv('');
            }
        }
    }, [pathName]);


    function CheckAndDirect(url: string) {
        let token = typeof window !== undefined ? localStorage.getItem("token") : "";
        setTimeout(() => {
            if (!token) {
                router.push("/signin");
                setActiveDiv('');
            } else {
                router.push(url);
            }
            setIsOpen(false);
        }, 1000);
    }

    useEffect(() => {
        async function profileHandler() {
            try {
                let token = typeof window !== undefined ? localStorage.getItem("token") : "";
                if (token) {
                    setIsSignedIn(true);

                    const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

                    const data = await getProfile();

                    if (data?.id) {
                        setIsSignedIn(true);
                        if (data.dpURL) {
                            setImg(ENDPOINT + "/" + data.dpURL);
                        }
                        setName(data.name);
                    } else {
                        setIsSignedIn(false);
                    }
                } else {
                    setIsSignedIn(false);
                }
            } catch (e) {
                console.error(e);
            }
        }

        profileHandler();

        setAR_Animal({ id: 0, name: "", modelURL: "" });
    }, [pathName]);

    function logoutHandler() {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        setIsSignedIn(false);
        setIsOpen(false);
        setActiveDiv('');
        router.push("/");
    }

    return (
        <div className={`${sriracha.className}`}>
            <div className="bg-white w-full flex justify-between items-center  shadow-lg p-2 overflow-x-hidden">
                <img
                    src="/logo.png"
                    alt="logo"
                    className="cursor-pointer w-[3rem] h-[3rem] md:w-[4rem] md:h-[4rem] mx-4 border-2 border-[var(--sec-bg)] rounded-full transform hover:rotate-[360deg] duration-500"
                    onClick={() => {
                        router.push("/");
                        setActiveDiv("");
                        setIsOpen(false);
                    }}
                />
                <div
                    className={`hidden px-2 lg:flex justify-center items-center mx-4 cursor-pointer ${activeDiv === "mathPractice"
                            ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                            : "text-slate-500"
                        }`}
                    onClick={() => {
                        handleDivClick("mathPractice");
                        CheckAndDirect("/math_practice");
                    }}
                >
                    <BiMath className="w-[2rem] h-[2rem] md:w-[3rem] md:h-[3rem] transform duration-500 hover:rotate-[360deg]" />
                    <p className="cursor-pointer text-xl md:text-2xl p-2 ml-4 font-semibold">
                        Practice Math
                    </p>
                </div>
                <div
                    className={`hidden px-2 lg:flex justify-center items-center mx-4 cursor-pointer   ${activeDiv === "wordPractice"
                            ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                            : "text-slate-500"
                        }`}
                    onClick={() => {
                        handleDivClick("wordPractice");
                        // CheckAndDirect("/word_practice");
                    }}
                >
                    <LuWholeWord className="w-[2rem] h-[2rem] md:w-[3rem] md:h-[3rem] transform duration-500 hover:rotate-[360deg]" />
                    <p className="cursor-pointer text-xl md:text-2xl p-2 ml-4 font-semibold">
                        Practice Word
                    </p>
                </div>
                <div
                    className={`hidden px-2 lg:flex justify-center items-center mx-4 cursor-pointer   ${activeDiv === "arAnimal"
                            ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                            : "text-slate-500"
                        }`}
                    onClick={() => {
                        handleDivClick("arAnimal");
                        CheckAndDirect("/ar_animal");
                    }}
                >
                    <FaPaw className="w-[2rem] h-[2rem] md:w-[3rem] md:h-[3rem] transform duration-500 hover:rotate-[360deg]" />
                    <p className="cursor-pointer text-xl md:text-2xl p-2 ml-4 font-semibold">
                        AR Animals
                    </p>
                </div>
                <div
                    className={`hidden px-2 lg:flex justify-center items-center mx-4 cursor-pointer   ${activeDiv === "storyTelling"
                            ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                            : "text-slate-500"
                        }`}
                    onClick={() => {
                        handleDivClick("storyTelling");
                        // CheckAndDirect("/story_telling");
                    }}
                >
                    <FaBookOpen className="w-[2rem] h-[2rem] md:w-[3rem] md:h-[3rem] transform duration-500 hover:rotate-[360deg]" />
                    <p className="cursor-pointer text-xl md:text-2xl p-2 ml-4 font-semibold">
                        Story Telling
                    </p>
                </div>
                {signin && !isSignedIn && (
                    <Button
                        className={`${open_sans.className} hidden lg:flex bg-[var(--sec-bg)] text-sm md:text-lg m-2 transform hover: scale-110 duration-300`}
                        onClick={() => {
                            router.push("/signin");
                            setIsOpen(false);
                        }}
                    >
                        Sign In
                    </Button>
                )}
                {isSignedIn && (
                    <div className="hidden lg:flex justify-center items-center mx-2 cursor-pointer">
                        <img
                            src={img ? img : "/default_profile.jpg"}
                            alt="profile pic"
                            className={`${path == "profile" && "hidden"
                                } w-[3rem] h-[3rem] md:w-[4rem] md:h-[4rem] border-2 border-[var(--sec-bg)] rounded-full mx-3`}
                            onClick={() => {
                                CheckAndDirect("/profile")
                            }}
                        />
                        <Button
                            className={`${open_sans.className} bg-red-800 text-sm md:text-lg m-2 transform hover: scale-110 duration-300`}
                            onClick={logoutHandler}
                        >
                            Log Out
                        </Button>
                    </div>
                )}
                <div className="lg:hidden flex items-center">
                    <GiHamburgerMenu
                        className="text-[var(--sec-bg)] w-[2rem] h-[2rem] cursor-pointer"
                        onClick={toggleMenu}
                    />
                </div>
            </div>
            {isOpen && (
                <div className="fixed shadow-xl top-0 left-0 w-full min-h-screen bg-white flex flex-col justify-start gap-8 items-center z-50 overflow-hidden">
                    <div className="flex justify-between items-center w-full px-4 py-3 cursor-pointer">
                        <img
                            src="/logo.png"
                            alt="logo"
                            onClick={() => {
                                router.push("/");
                                setActiveDiv("");
                                setIsOpen(false);
                            }}
                            className="w-[3rem] h-[3rem] rounded-full border-2 border-[var(--sec-bg)]"
                        />
                        <RxCross2
                            className="w-[2rem] h-[2rem] cursor-pointer"
                            onClick={toggleMenu}
                        />
                    </div>
                    <div className="flex justify-center items-center p-2">
                        {signin && !isSignedIn && (
                            <Button
                                className={`${open_sans.className} bg-[var(--sec-bg)] text-sm`}
                                onClick={() => {
                                    router.push("/signin");
                                    setIsOpen(false);
                                }}
                            >
                                Sign In
                            </Button>
                        )}
                    </div>
                    {isSignedIn && (
                        <div className="flex flex-col justify-center items-center mx-4 cursor-pointer">
                            <img
                                src={img ? img : "default_profile.jpg"}
                                alt="profile pic"
                                className={`${path === "profile" && "hidden"
                                    } w-[4rem] h-[4rem] border-2 border-[var(--sec-bg)] rounded-full my-2`}
                                onClick={() => {
                                    CheckAndDirect("/profile")
                                }}
                            />
                            <p
                                className={`${path === "profile" && "hidden"
                                    } text-md text-[var(--sec-bg)] font-semibold my-2`}
                            >
                                {name}
                            </p>
                            <Button
                                className="bg-red-800 text-sm md:text-lg"
                                onClick={logoutHandler}
                            >
                                Log Out
                            </Button>
                        </div>
                    )}
                    <div
                        className={`p-2 inline-flex justify-center items-center cursor-pointer ${activeDiv === "mathPractice"
                                ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                                : "text-slate-500"
                            }`}
                        onClick={() => {
                            handleDivClick("mathPractice");
                            // CheckAndDirect("/math_practice");
                        }}
                    >
                        <BiMath className="w-[2rem] h-[2rem]" />
                        <p className="cursor-pointer text-md ml-3 p-2 font-semibold">
                            Practice Math
                        </p>
                    </div>
                    <div
                        className={`p-2 inline-flex justify-center items-center cursor-pointer ${activeDiv === "wordPractice"
                                ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                                : "text-slate-500"
                            }`}
                        onClick={() => {
                            handleDivClick("wordPractice");
                            // CheckAndDirect("/word_practice");
                        }}
                    >
                        <LuWholeWord className="w-[2rem] h-[2rem]" />
                        <p className="cursor-pointer text-md ml-3 p-2 font-semibold">
                            Practice Word
                        </p>
                    </div>
                    <div
                        className={`p-2 inline-flex justify-center items-center cursor-pointer ${activeDiv === "arAnimal"
                                ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                                : "text-slate-500"
                            }`}
                        onClick={() => {
                            handleDivClick("arAnimal");
                            CheckAndDirect("/ar_animal");
                        }}
                    >
                        <FaPaw className="w-[2rem] h-[2rem]" />
                        <p className="cursor-pointer text-md ml-3 p-2  font-semibold">
                            AR Animals
                        </p>
                    </div>
                    <div
                        className={`p-2 inline-flex justify-center items-center cursor-pointer ${activeDiv === "storyTelling"
                                ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                                : "text-slate-500"
                            }`}
                        onClick={() => {
                            handleDivClick("storyTelling");
                            // CheckAndDirect("/story_telling");
                        }}
                    >
                        <FaBookOpen className="w-[2rem] h-[2rem]" />
                        <p className="cursor-pointer text-md ml-3 p-2  font-semibold">
                            Story Telling
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
