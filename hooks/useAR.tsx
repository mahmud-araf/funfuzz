"use client";
const ENDPOINT  = process.env.NEXT_PUBLIC_ENDPOINT;

const useAR = () => {

    const getArAnimals = async () => {
        const res = await fetch(`${ENDPOINT}/animal-ar/all`);
        const data = await res.json();
        return data;
    }

    return { getArAnimals };
    
}

export default useAR;


