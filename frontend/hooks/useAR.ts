"use client";
const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;


const useAR = () => {
    const getArAnimals = async () => {
        const res = await fetch(`${ENDPOINT}/animal-ar/all`,
            {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    "ngrok-skip-browser-warning": "true",
                },
            }
        );
        const data = await res.json();
        return data;
    };

    const createAnimalAR = async (name: string, file: File) => {
        const formData = new FormData();
        formData.append('name', name);
        formData.append('file', file);

        const res = await fetch(`${ENDPOINT}/animal-ar`, {
            method: 'POST',
            body: formData,
            headers: {
                "ngrok-skip-browser-warning": "true",
            }
        });
        const data = await res.json();
        return data;
    };

    const updateAnimalAR = async (id: number, name?: string, file?: File) => {
        const formData = new FormData();
        if (name) formData.append('name', name);
        if (file) formData.append('file', file);

        const res = await fetch(`${ENDPOINT}/animal-ar/${id}`, {
            method: 'PUT',
            body: formData,
            headers: {
                "ngrok-skip-browser-warning": "true",
            }
        });
        const data = await res.json();
        return data;
    };

    const deleteAnimalAR = async (id: number) => {
        const res = await fetch(`${ENDPOINT}/animal-ar/${id}`, {
            method: 'DELETE',
            headers: {
                "ngrok-skip-browser-warning": "true",
            }
        });
        const data = await res.json();
        return data;
    };

    return { getArAnimals, createAnimalAR, updateAnimalAR, deleteAnimalAR };
};

export default useAR;
