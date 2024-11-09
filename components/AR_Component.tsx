import { AR_ContextProvider } from "@/contexts/AR_Context";
import AR_AnimalSelection from "./AR_AnimalSelection";
import AR_Animal from "./AR_Animal";

export default function AR_Component() {
    
    return (
        <AR_ContextProvider>
            <div className="w-full min-h-screen m-4 flex flex-col justify-start items-center">
               <AR_AnimalSelection />
               <AR_Animal />
            </div>
        </AR_ContextProvider>
    )
};
