"use client";

import AR_Context from "@/contexts/AR_Context";
import { generateAnimalDetails } from "@/lib/gemini";
import type { AR_AnimalDetails } from "@/types/AR_Type";
import { useContext, useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { sriracha } from "@/lib/font";


export default function AR_AnimalDetails() {
    const context = useContext(AR_Context);
    const [animalDetails, setAnimalDetails] = useState<AR_AnimalDetails | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    if (!context) {
        throw new Error('AR_Context must be used within an AR_ContextProvider');
    }

    const { ar_animal } = context;

    useEffect(() => {
        const fetchAnimalDetails = async () => {
            if (ar_animal.name) {
                setIsLoading(true);
                setAnimalDetails(null);
                try {
                    const details = await generateAnimalDetails(ar_animal);
                    setAnimalDetails(details);
                } catch (error) {
                    console.error("Error fetching animal details:", error);
                } finally {
                    setIsLoading(false);
                }
            }
        };
        fetchAnimalDetails();
    }, [ar_animal]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] w-full">
                <Loader2 className="h-12 w-12 animate-spin text-[var(--sec-bg)]" />
                <p className={`${sriracha.className} text-lg text-[var(--sec-bg)] mt-4`}>
                    Loading...
                </p>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-start gap-3 p-4">
            {ar_animal.id !== 0 && animalDetails !== null && (
                <div className="w-full max-w-3xl bg-white rounded-xl overflow-hidden shadow-lg">
                    <div className={`${sriracha.className} bg-[var(--sec-bg)] text-white text-xl md:text-2xl font-bold p-4 text-center`}>
                        {ar_animal.name}'s Details
                    </div>
                    <div className="p-1 md:p-4">
                        <table className="w-full table-auto">
                            <tbody>
                                {[
                                    { label: "Scientific Name", value: animalDetails.scientific_name },
                                    { label: "Size", value: animalDetails.size },
                                    { label: "Weight", value: animalDetails.weight },
                                    { label: "Lifespan", value: animalDetails.lifespan },
                                    { label: "Habitat", value: animalDetails.habitat },
                                    { label: "Diet", value: animalDetails.diet },
                                    { label: "Unique Features", value: animalDetails.unique_features }
                                ].map((row, index) => (
                                    <tr key={row.label} 
                                        className={`transition-colors duration-200 hover:bg-gray-50
                                            ${index !== 6 ? 'border-b border-gray-200' : ''}`}
                                    >
                                        <td className="py-4 px-6 text-sm md:text-base font-bold text-[var(--sec-bg)] w-1/3">
                                            {row.label}
                                        </td>
                                        <td className="py-4 px-6 text-sm md:text-base text-gray-700">
                                            {row.value}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};
