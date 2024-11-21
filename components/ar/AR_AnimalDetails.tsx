"use client";

import AR_Context from "@/contexts/AR_Context";
import { generateAnimalDetails } from "@/lib/gemini";
import type { AR_AnimalDetails } from "@/types/AR_Type";
import { useContext, useEffect, useState, Fragment } from "react";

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
        <div className="flex flex-col items-center justify-start gap-3">
            {ar_animal.id !== 0 && animalDetails !== null && (
                <>
                    <table className="w-full table-auto border-rounded-xl bg-[var(--table)] shadow-none rounded-xl">
                        <tbody>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Scientific Name</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.scientific_name}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Size</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.size}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Weight</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.weight}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Lifespan</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.lifespan}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Habitat</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.habitat}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Diet</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.diet}</td>
                            </tr>
                            <tr>
                                <td className="font-bold border-4 border-white px-4 py-2 shadow-lg">Unique Features</td>
                                <td className="border-4 border-white px-4 py-2 shadow-lg">{animalDetails?.unique_features}</td>
                            </tr>
                        </tbody>
                    </table>
                </>
            )}
        </div>
    );

};
