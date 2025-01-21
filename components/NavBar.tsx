"use client";
import { useContext, useEffect, useState } from "react";
import { BiMath } from "react-icons/bi";
import { LuWholeWord } from "react-icons/lu";
import { FaPaw, FaBookOpen } from "react-icons/fa";
import { Button } from "./ui/button";
import { GiHamburgerMenu } from "react-icons/gi";
import { RxCross2 } from "react-icons/rx";
import { usePathname, useRouter } from "next/navigation";
import Div_Context from "@/contexts/Div_Context";
import { open_sans, sriracha } from "@/lib/font";
import SignIn_Context from "@/contexts/SignIn_Context";
import AR_Context from "@/contexts/AR_Context";
import useProfile from "@/hooks/useProfile";
import { useTheme } from "@/contexts/ThemeContext";
import { FaMale, FaFemale } from "react-icons/fa";

export default function NavBar() {
  const router = useRouter();
  const pathName = usePathname();
  const path = pathName.split("/").pop();

  const div_context = useContext(Div_Context);
  const signin_context = useContext(SignIn_Context);
  const ar_animal_context = useContext(AR_Context);

  const { getProfile } = useProfile();
  const { theme, setTheme } = useTheme();
  const [isThemeChanging, setIsThemeChanging] = useState(false);

  if (!div_context) {
    throw new Error("Div_Context must be used within a Div_ContextProvider");
  }

  if (!signin_context) {
    throw new Error(
      "SignIn_Context must be used within a SignIn_ContextProvider"
    );
  }

  if (!ar_animal_context) {
    throw new Error("AR_Context must be used within an AR_ContextProvider");
  }

  const { signin, isSignIn, setIsSignIn, setRedirectLink } = signin_context;
  const { div, setDiv } = div_context;
  const { setAR_Animal } = ar_animal_context;

  const [isOpen, setIsOpen] = useState(false);
  const [activeDiv, setActiveDiv] = useState<string | null>(null);
  const [previousDiv, setPreviousDiv] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [img, setImg] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function to reset overflow when component unmounts
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "ROLE_ADMIN") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [pathName]);

  useEffect(() => {

    const role = localStorage.getItem("role");
    if(role === "ROLE_ADMIN" && !pathName.includes("admin")){
      router.push("/admin/dashboard/math-management");
    }
  },[pathName])
    
  useEffect(() => {
    if (pathName === "/") {
      setActiveDiv("");
      setDiv("");
    } else if (!activeDiv && div) {
      setActiveDiv(div);
      setPreviousDiv(null);
    }
    else if(activeDiv!==div && div!==null && div!=="")
    {
      setPreviousDiv(activeDiv);
      setActiveDiv(div);
    }
    else if(activeDiv && pathName==="/profile")
    {
      setPreviousDiv(activeDiv);
      setActiveDiv("");
      setDiv("");
    }
  }, [pathName]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleDivClick = (divName: string) => {
    setActiveDiv(divName);
    setPreviousDiv(activeDiv);
    setTimeout(() => {
      setPreviousDiv(null);
    }, 300);
  };

  useEffect(() => {
    if (
      pathName !== "/" &&
      pathName !== "/signin" &&
      pathName !== "/signup" &&
      pathName !== "/forgot_password" &&
      pathName !== "/reset_password"
    ) {
      let token =
        typeof window !== undefined ? localStorage.getItem("token") : "";
      if (!token) {
        setRedirectLink(pathName);
        router.push("/signin"); 
        setActiveDiv("");
      }
    } 
  }, [pathName]);

  function CheckAndDirect(url: string) {
    let token =
      typeof window !== undefined ? localStorage.getItem("token") : "";
    setTimeout(() => {
      if (!token) {
        setRedirectLink(url);
        router.push("/signin");
        // setActiveDiv("");
      } else {
        router.push(url);
      }
      setIsOpen(false);
    }, 1000);
  }

  useEffect(() => {
    async function profileHandler() {
      try {
        let token =
          typeof window !== undefined ? localStorage.getItem("token") : "";
        if (token) {
          setIsSignIn(true);

          const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

          const data = await getProfile();

          if (data?.id) {
            setIsSignIn(true);
            if (data.dpURL) {
              setImg(ENDPOINT + "/" + data.dpURL);
            }
            setName(data.name);
          } else {
            setIsSignIn(false);
          }
        } else {
          setIsSignIn(false);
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
    localStorage.removeItem("role");
    setIsSignIn(false);
    setIsOpen(false);
    setActiveDiv("");
    setIsAdmin(false);
    setPreviousDiv(null);
    setTheme("girl");
    setRedirectLink(null);
    router.push("/");
  }

  const navItemClass = (divName: string) =>
    `hidden px-2 lg:flex justify-center items-center mx-2 cursor-pointer transform hover:scale-110 ${
      previousDiv !== divName ? "duration-300" : ""
    } ${
      activeDiv === divName
        ? "text-[var(--sec-bg)] rotate-[360deg]"
        : "text-slate-500"
    }`;

  const handleThemeChange = () => {
    setIsThemeChanging(true);
    const newTheme = theme === "girl" ? "boy" : "girl";
    setTheme(newTheme);
    setTimeout(() => setIsThemeChanging(false), 300);
  };

  return (
    <div className={`${sriracha.className}`}>
      <div
        className={`${
          isAdmin
            ? "bg-[var(--admin-bg-primary)] border-2 border-[var(--admin-border)]"
            : "bg-gradient-to-r from-white via-[var(--third-bg)] to-white"
        }  w-full flex justify-between items-center shadow-xl p-2 md:p-3 overflow-x-hidden fixed top-0 left-0 z-50`}
      >
        <div className="relative group">
          <div className="absolute -inset-1  rounded-full opacity-0 group-hover:opacity-70 transition-all duration-500 blur-md"></div>
          <img
            src="/logo.png"
            alt="logo"
            className={`relative cursor-pointer w-[3rem] h-[3rem] md:w-[4rem] md:h-[4rem] mx-4 border-2 ${
              isAdmin
                ? "border-[var(--admin-accent)] bg-[var(--admin-accent)]"
                : "border-[var(--sec-bg)] bg-[var(--p-bg)]"
            } rounded-full transform hover:rotate-[360deg] hover:scale-105 duration-500`}
            onClick={() => {
              if (isAdmin) {
                router.push("/admin/dashboard/math-management");
              } else {
                router.push("/");
              }
              setPreviousDiv(activeDiv);
              setActiveDiv("");
              setIsOpen(false);
            }}
          />
        </div>

        {!isAdmin && (
          <>
            <div
              className={navItemClass("mathPractice")}
              onClick={() => {
                handleDivClick("mathPractice");
                CheckAndDirect("/math_difficulty");
              }}
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <div className="relative flex items-center px-4 py-2 rounded-xl">
                  <BiMath className="w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] transform duration-500 group-hover:rotate-[360deg]" />
                  <p className="cursor-pointer text-sm lg:text-lg ml-2 font-semibold">
                    Practice Math
                  </p>
                </div>
              </div>
            </div>

            <div
              className={navItemClass("wordPractice")}
              onClick={() => {
                handleDivClick("wordPractice");
                // CheckAndDirect("/word_practice");
              }}
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <div className="relative flex items-center px-4 py-2 rounded-xl">
                  <LuWholeWord className="w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] transform duration-500 group-hover:rotate-[360deg]" />
                  <p className="cursor-pointer text-sm md:text-lg ml-2 font-semibold">
                    Practice Word
                  </p>
                </div>
              </div>
            </div>

            <div
              className={navItemClass("arAnimal")}
              onClick={() => {
                handleDivClick("arAnimal");
                CheckAndDirect("/ar_animal");
              }}
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <div className="relative flex items-center px-4 py-2 rounded-xl">
                  <FaPaw className="w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] transform duration-500 group-hover:rotate-[360deg]" />
                  <p className="cursor-pointer text-sm md:text-lg ml-2 font-semibold">
                    AR Animals
                  </p>
                </div>
              </div>
            </div>

            <div
              className={navItemClass("storyTelling")}
              onClick={() => {
                handleDivClick("storyTelling");
                CheckAndDirect("/story_telling");
              }}
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <div className="relative flex items-center px-4 py-2 rounded-xl">
                  <FaBookOpen className="w-[1.5rem] h-[1.5rem] md:w-[2rem] md:h-[2rem] transform duration-500 group-hover:rotate-[360deg]" />
                  <p className="cursor-pointer text-sm md:text-lg ml-2 font-semibold">
                    Story Telling
                  </p>
                </div>
              </div>
            </div>
          </>
        )}

        {!isAdmin && (
          <div
            className={`hidden lg:block relative w-[1rem] h-[1rem] ${isSignIn?"lg:w-[3.15rem]":"lg:w-[3rem]"} lg:h-[3rem] xl:w-[4rem] xl:h-[4rem] cursor-pointer`}
            onClick={handleThemeChange}
          >
            {/* Fixed border */}
            <div className="absolute inset-0 border-2 border-[var(--sec-bg)] rounded-full bg-white" />

            {/* Icon Container */}
            <div className="absolute inset-0 overflow-hidden rounded-full">
              {/* Current Icon */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in-out ${
                  isThemeChanging ? "-translate-y-[200%]" : "translate-y-0"
                }`}
              >
                {theme === "girl" ? (
                  <FaFemale className="w-[2rem] h-[2rem] xl:w-[2.5rem] xl:h-[2.5rem] text-[var(--sec-bg)]" />
                ) : (
                  <FaMale className="w-[2rem] h-[2rem] xl:w-[2.5rem] xl:h-[2.5rem] text-[var(--sec-bg)]" />
                )}
              </div>

              {/* Next Icon */}
              <div
                className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in-out ${
                  isThemeChanging ? "translate-y-0" : "translate-y-[200%]"
                }`}
                style={{ top: "100%", height: "100%" }}
              >
                {theme === "girl" ? (
                  <FaMale className="w-[2rem] h-[2rem] xl:w-[2.5rem] xl:h-[2.5rem] text-[var(--sec-bg)]" />
                ) : (
                  <FaFemale className="w-[2rem] h-[2rem] xl:w-[2.5rem] xl:h-[2.5rem] text-[var(--sec-bg)]" />
                )}
              </div>
            </div>
          </div>
        )}

        {signin && !isSignIn && (
          <Button
            variant="outline"
            className={`${open_sans.className} hidden lg:flex relative group border-2 border-[var(--p-bg)] text-[var(--p-bg)] font-bold bg-transparent text-sm md:text-lg m-2 transform hover:scale-110 duration-300 hover:bg-transparent hover:text-[var(--p-bg)]`}
            onClick={() => {
              router.push("/signin");
              setIsOpen(false);
            }}
          >
            <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
            <span className="relative">Sign In</span>
          </Button>
        )}

        {isSignIn && (
          <div className="hidden lg:flex justify-between items-center lg:mx-2 gap-4">
            <div className="relative group cursor-pointer">
              <div
                className={`absolute -inset-1 bg-gradient-to-r ${
                  isAdmin
                    ? "from-[var(--admin-accent)] to-[var(--admin-accent-hover)]"
                    : "from-[var(--button-2)] to-[var(--button-1)]"
                }  rounded-full opacity-0 group-hover:opacity-70 transition-all duration-300 blur-md`}
              ></div>
              <img
                src={img ? img : "/default_profile.jpg"}
                alt="profile pic"
                className={`${
                  path == "profile" && "hidden"
                } relative w-[1rem] h-[1rem] lg:w-[3.5rem] lg:h-[3rem] xl:w-[4rem] xl:h-[4rem] border-2 ${
                  isAdmin
                    ? "border-[var(--admin-accent)]"
                    : "border-[var(--sec-bg)]"
                } rounded-full transform group-hover:scale-105 duration-300`}
                onClick={() => {
                  if(isAdmin){
                    CheckAndDirect("/admin/profile");
                  }else{
                    CheckAndDirect("/profile");
                  }
                }}
              />
            </div>
            <Button
              variant="outline"
              className={`${open_sans.className} relative group border-2 ${
                isAdmin
                  ? "border-[var(--admin-accent)] text-[var(--admin-accent)]"
                  : "border-[var(--sec-bg)] text-[var(--sec-bg)]"
              } font-bold bg-transparent text-sm md:text-md lg:text-lg transform hover:scale-110 duration-300 hover:bg-transparent ${
                isAdmin
                  ? "hover:text-[var(--admin-accent)]"
                  : "hover:text-[var(--sec-bg)]"
              }`}
              onClick={logoutHandler}
            >
              <div className="absolute -inset-1  rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <span className="relative">Log Out</span>
            </Button>
          </div>
        )}

        {!isAdmin && (
          <div className="lg:hidden flex items-center mr-4">
            <div className="relative group">
              <div className="absolute -inset-2 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <GiHamburgerMenu
                className="relative text-[var(--sec-bg)] w-[2rem] h-[2rem] cursor-pointer transform group-hover:rotate-180 duration-300"
                onClick={toggleMenu}
              />
            </div>
          </div>
        )}
        {isAdmin && (
          <div className="flex lg:hidden justify-center items-center mx-2 gap-4">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--admin-accent)] to-[var(--admin-accent-hover)] rounded-full opacity-0 group-hover:opacity-70 transition-all duration-300 blur-md"></div>
              <img
                src={img ? img : "/default_profile.jpg"}
                alt="profile pic"
                className={`${
                  path == "profile" && "hidden"
                } relative w-[2.5rem] h-[2.5rem] lg:w-[4rem] lg:h-[4rem] border-2 border-[var(--admin-accent)] rounded-full transform group-hover:scale-105 duration-300`}
                onClick={() => {
                  if(isAdmin){
                    CheckAndDirect("/admin/profile");
                  }else{
                    CheckAndDirect("/profile");
                  }
                }}
              />
            </div>
            <Button
              variant="outline"
              className={`${open_sans.className} relative group border-2 ${
                isAdmin
                  ? "border-[var(--admin-accent)] text-[var(--admin-accent)]"
                  : "border-[var(--sec-bg)] text-[var(--sec-bg)]"
              } font-bold bg-transparent text-sm md:text-lg transform hover:scale-110 duration-300 hover:bg-transparent ${
                isAdmin
                  ? "hover:text-[var(--admin-accent)]"
                  : "hover:text-[var(--sec-bg)]"
              }`}
              onClick={logoutHandler}
            >
              <div className="absolute -inset-1  rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <span className="relative">Log Out</span>
            </Button>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {!isAdmin && isOpen && (
        <div className="fixed shadow-xl top-0 left-0 w-full min-h-screen bg-gradient-to-b from-white via-[var(--third-bg)] to-white flex flex-col justify-start gap-8 items-center z-50 overflow-hidden">
          <div className="flex justify-between items-center w-full px-4 py-3">
            <div className="relative group cursor-pointer">
              <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-full opacity-0 group-hover:opacity-70 transition-all duration-500 blur-md"></div>
              <img
                src="/logo.png"
                alt="logo"
                onClick={() => {
                  if (isAdmin) {
                    router.push("/admin/dashboard/math-management");
                  } else {
                    router.push("/");
                  }
                  setPreviousDiv(activeDiv);
                  setActiveDiv("");
                  setIsOpen(false);
                }}
                className="relative w-[3rem] h-[3rem] rounded-full border-2 border-[var(--sec-bg)] bg-[var(--p-bg)] transform group-hover:rotate-[360deg] group-hover:scale-105 duration-500"
              />
            </div>
            <div
              className="relative w-[3rem] h-[3rem] cursor-pointer"
              onClick={handleThemeChange}
            >
              {/* Fixed border */}
              <div className="absolute inset-0 border-2 border-[var(--sec-bg)] rounded-full bg-white" />

              {/* Icon Container */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                {/* Current Icon */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in-out ${
                    isThemeChanging ? "-translate-y-[200%]" : "translate-y-0"
                  }`}
                >
                  {theme === "girl" ? (
                    <FaFemale className="w-[2rem] h-[2rem]  text-[var(--sec-bg)]" />
                  ) : (
                    <FaMale className="w-[2rem] h-[2rem] text-[var(--sec-bg)]" />
                  )}
                </div>

                {/* Next Icon */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ease-in-out ${
                    isThemeChanging ? "translate-y-0" : "translate-y-[200%]"
                  }`}
                  style={{ top: "100%", height: "100%" }}
                >
                  {theme === "girl" ? (
                    <FaMale className="w-[2rem] h-[2rem]  text-[var(--sec-bg)]" />
                  ) : (
                    <FaFemale className="w-[2rem] h-[2rem]  text-[var(--sec-bg)]" />
                  )}
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-2  rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <RxCross2
                className="relative w-[2rem] h-[2rem] cursor-pointer text-[var(--sec-bg)] transform group-hover:rotate-180 duration-300"
                onClick={toggleMenu}
              />
            </div>
          </div>

          <div className="flex justify-center items-center p-2">
            {signin && !isSignIn && (
              <Button
                variant="outline"
                className={`${open_sans.className} relative group border-2 border-[var(--p-bg)] text-[var(--p-bg)] font-bold bg-transparent text-sm hover:bg-transparent hover:text-[var(--primary-bg)] transform hover:scale-110 duration-300`}
                onClick={() => {
                  router.push("/signin");
                  setIsOpen(false);
                }}
              >
                <div className="absolute -inset-1  rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <span className="relative">Sign In</span>
              </Button>
            )}
          </div>

          {isSignIn && (
            <div className="flex flex-col justify-center items-center mx-4 cursor-pointer">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-full opacity-0 group-hover:opacity-70 transition-all duration-300 blur-md"></div>
                <img
                  src={img ? img : "/default_profile.jpg"}
                  alt="profile pic"
                  className={`${
                    path === "profile" && "hidden"
                  } relative w-[4rem] h-[4rem] border-2 border-[var(--sec-bg)] rounded-full my-2 transform group-hover:scale-105 duration-300`}
                  onClick={() => {
                    if(isAdmin){
                      CheckAndDirect("/admin/profile");
                    }else{
                      CheckAndDirect("/profile");
                    }
                  }}
                />
              </div>
              <p
                className={`${
                  path === "profile" && "hidden"
                } text-md text-[var(--sec-bg)] font-semibold my-2`}
              >
                {name}
              </p>
              <Button
                variant="outline"
                className={`${open_sans.className} relative group border-2 border-[var(--sec-bg)] text-[var(--sec-bg)] font-bold bg-transparent text-sm md:text-lg m-2 transform hover:scale-110 duration-300 hover:bg-transparent hover:text-[var(--sec-bg)]`}
                onClick={logoutHandler}
              >
                <div className="absolute -inset-1  rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
                <span className="relative">Log Out</span>
              </Button>
            </div>
          )}

          {/* Mobile Menu Items */}
          <div className="flex flex-col gap-6 w-full px-4">
            <div
              className={`p-4 flex items-center justify-center rounded-xl cursor-pointer relative group ${
                activeDiv === "mathPractice"
                  ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                  : "text-slate-500"
              }`}
              onClick={() => {
                handleDivClick("mathPractice");
                CheckAndDirect("/math_difficulty");
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <BiMath className="w-[2rem] h-[2rem] transform group-hover:rotate-[360deg] duration-500" />
              <p className="text-md ml-3 font-semibold">Practice Math</p>
            </div>

            <div
              className={`p-4 flex items-center justify-center rounded-xl cursor-pointer relative group ${
                activeDiv === "wordPractice"
                  ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                  : "text-slate-500"
              }`}
              onClick={() => {
                handleDivClick("wordPractice");
                // CheckAndDirect("/word_practice");
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <LuWholeWord className="w-[2rem] h-[2rem] transform group-hover:rotate-[360deg] duration-500" />
              <p className="text-md ml-3 font-semibold">Practice Word</p>
            </div>

            <div
              className={`p-4 flex items-center justify-center rounded-xl cursor-pointer relative group ${
                activeDiv === "arAnimal"
                  ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                  : "text-slate-500"
              }`}
              onClick={() => {
                handleDivClick("arAnimal");
                CheckAndDirect("/ar_animal");
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <FaPaw className="w-[2rem] h-[2rem] transform group-hover:rotate-[360deg] duration-500" />
              <p className="text-md ml-3 font-semibold">AR Animals</p>
            </div>

            <div
              className={`p-4 flex items-center justify-center rounded-xl cursor-pointer relative group ${
                activeDiv === "storyTelling"
                  ? "text-[var(--sec-bg)] transform rotate-[360deg] duration-500"
                  : "text-slate-500"
              }`}
              onClick={() => {
                handleDivClick("storyTelling");
                CheckAndDirect("/story_telling");
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--button-2)] to-[var(--button-1)] rounded-xl opacity-0 group-hover:opacity-20 transition-all duration-300"></div>
              <FaBookOpen className="w-[2rem] h-[2rem] transform group-hover:rotate-[360deg] duration-500" />
              <p className="text-md ml-3 font-semibold">Story Telling</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
