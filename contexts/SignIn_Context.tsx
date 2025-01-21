"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type SignIn_ContextType = {
    signin: boolean;
    setSignIn: (value: boolean) => void;
    isSignIn: boolean;
    setIsSignIn: (value: boolean) => void;
    redirectLink : string | null;
    setRedirectLink: (value: string | null) => void;
}

const SignIn_Context = createContext<SignIn_ContextType| undefined>(undefined);


export const SignIn_ContextProvider = ({ children }: { children: ReactNode }) => {
    const [signin, setSignIn] = useState<boolean>(true);
    const [isSignIn, setIsSignIn] = useState<boolean>(false);
    const [redirectLink,setRedirectLink] = useState<string | null>(null);
    
    return (
        <SignIn_Context.Provider value={{ signin, setSignIn, isSignIn, setIsSignIn, redirectLink, setRedirectLink}}>
            {children}
        </SignIn_Context.Provider>
    );
}

export function useSignIn() {
    const context = useContext(SignIn_Context);
    if (context === undefined) {
        throw new Error("useSignIn must be used within a SignIn_ContextProvider");
    }
    return context;
}