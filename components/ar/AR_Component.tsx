"use client";
import AR_AnimalSelection from "./AR_AnimalSelection";
import AR_Animal from "./AR_Animal";
import AR_AnimalDetails from "./AR_AnimalDetails";

export default function AR_Component() {

    return (
        <div className="max-w-full min-h-screen mt-1 md:m-4 flex flex-col justify-start items-center overflow-x-hidden gap-4">
            <AR_AnimalSelection />
            <div className="w-full flex flex-col-reverse md:flex-row justify-between items-center md:items-start gap-4">
                <div className="md:w-[40%] h-full flex justify-center items-center">
                    <AR_AnimalDetails />
                </div>
                <AR_Animal />
            </div>
        </div>
    )
};
