"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type Div_ContextType = {
    div: string;
    setDiv: (value: string) => void;
}

const Div_Context = createContext<Div_ContextType| undefined>(undefined);


export const Div_ContextProvider = ({ children }: { children: ReactNode }) => {
    const [div, setDiv] = useState<string>('');

    return (
        <Div_Context.Provider value={{ div, setDiv}}>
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