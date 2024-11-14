"use client";
import { createContext, ReactNode, useState } from "react";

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

export default Div_Context;
