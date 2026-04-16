"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type Div_ContextType = {
    activeDiv: string;
    setActiveDiv: (value: string) => void;
    previousDiv: string;
    setPreviousDiv: (value: string) => void;
}

const Div_Context = createContext<Div_ContextType| undefined>(undefined);


export const Div_ContextProvider = ({ children }: { children: ReactNode }) => {
    const [activeDiv, setActiveDiv] = useState<string>('');
    const [previousDiv, setPreviousDiv] = useState<string>('');

    return (
        <Div_Context.Provider value={{ activeDiv, setActiveDiv, previousDiv, setPreviousDiv}}>
            {children}
        </Div_Context.Provider>
    );
}

export function useDiv() {
    const context = useContext(Div_Context);
        if (context === undefined) {
            throw new Error("useDiv must be used within a Div_ContextProvider");
    }
    return context;
}