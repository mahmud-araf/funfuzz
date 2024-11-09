
export type AR_Animal = {
    id: number;
    name: string;
    modelURL: string;
}

export type AR_ContextType = {
    ar_animal: AR_Animal;
    setAR_Animal: (animal: AR_Animal) => void;
}
