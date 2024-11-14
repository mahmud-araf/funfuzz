"use client";

import AR_Context from "@/contexts/AR_Context";
import { generateAnimalDetails } from "@/lib/gemini";
import type { AR_AnimalDetails } from "@/types/AR_Type";
import { useContext, useEffect, useState } from "react";

export default function AR_AnimalDetails() {

    const context = useContext(AR_Context);
    const [animalDetails, setAnimalDetails] = useState<AR_AnimalDetails | null>(null);

    if (!context) {
        throw new Error('AR_Context must be used within an AR_ContextProvider');
    }


    const { ar_animal } = context;

    useEffect(() => {
        const fetchAnimalDetails = async () => {
            if (ar_animal.name) {
                const details = await generateAnimalDetails(ar_animal);
                setAnimalDetails(details);
            }
        };
        fetchAnimalDetails();
    }, [ar_animal]);

    return (
        <div className="w-full flex flex-col items-center justify-start gap-3">

            {ar_animal.id!==0 && animalDetails!==null && (
                <>
                    <h1 className="text-2xl text-[var(--sec-bg)] font-bold">{ar_animal.name}</h1>
                    <table className="w-full table-auto border-collapse border-white shadow-lg rounded-xl bg-[#f7dfe1]">
                        <tbody>
                            <tr>
                                <td className="font-bold border px-4 py-2">Scientific Name</td>
                                <td className="border px-4 py-2">{animalDetails?.scientific_name}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Size</td>
                                <td className="border px-4 py-2">{animalDetails?.size}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Weight</td>
                                <td className="border px-4 py-2">{animalDetails?.weight}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Lifespan</td>
                                <td className="border px-4 py-2">{animalDetails?.lifespan}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Habitat</td>
                                <td className="border px-4 py-2">{animalDetails?.habitat}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Diet</td>
                                <td className="border px-4 py-2">{animalDetails?.diet}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border px-4 py-2">Unique Features</td>
                                <td className="border px-4 py-2">{animalDetails?.unique_features}</td>
                            </tr>
                        </tbody>
                    </table>
                </>
            ) 
            }
        </div>
    )

};
