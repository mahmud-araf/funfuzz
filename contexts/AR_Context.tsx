"use client";
import { AR_Animal, AR_ContextType } from "@/types/AR_Type";
import { createContext, ReactNode, useContext, useState } from "react";

const AR_Context = createContext<AR_ContextType | undefined>(undefined);


export const AR_ContextProvider = ({ children }: { children: ReactNode }) => {
    const [ar_animal, setAR_Animal] = useState<AR_Animal>({
        id: 0,
        name: "",
        modelURL: ""
    });

    return (
        <AR_Context.Provider value={{ ar_animal, setAR_Animal }}>
            {children}
        </AR_Context.Provider>
    );
}

export function useARC() {
    const context = useContext(AR_Context);
    if (context === undefined) {
        throw new Error("useAR must be used within a AR_ContextProvider");
    }
    return context;
}