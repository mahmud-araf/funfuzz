"use client";
import { createContext, ReactNode, useState } from "react";

type SignIn_ContextType = {
    signin: boolean;
    setSignIn: (value: boolean) => void;
    isSignIn: boolean;
    setIsSignIn: (value: boolean) => void;
}

const SignIn_Context = createContext<SignIn_ContextType| undefined>(undefined);


export const SignIn_ContextProvider = ({ children }: { children: ReactNode }) => {
    const [signin, setSignIn] = useState<boolean>(true);
    const [isSignIn, setIsSignIn] = useState<boolean>(false);
    
    return (
        <SignIn_Context.Provider value={{ signin, setSignIn, isSignIn, setIsSignIn}}>
            {children}
        </SignIn_Context.Provider>
    );
}

export default SignIn_Context;