
export type AR_Animal = {
    id: number;
    name: string;
    modelURL: string;
}

export type AR_ContextType = {
    ar_animal: AR_Animal;
    setAR_Animal: (animal: AR_Animal) => void;
}

export type AR_AnimalDetails = {
    scientific_name: string;
    size: string;
    weight: string;
    lifespan: string;
    habitat: string;
    diet: string;
    unique_features: string;
}
