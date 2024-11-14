import { AR_Animal, AR_AnimalDetails } from "@/types/AR_Type";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { json } from "stream/consumers";


const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || "";

const genAI = new GoogleGenerativeAI(API_KEY);

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function generateAnimalDetails(type: AR_Animal ) : Promise<AR_AnimalDetails | null> {

    const prompt = `Write in JSON format about scientific name, size, weight, lifespan, habitat, diet, and unique features of ${type.name}. write the json data like {
    scientific_name: string;
    size: string;
    weight: string;
    lifespan: string;
    habitat: string;
    diet: string;
    unique_features: string;
    }. Just give the JSON data, no extra text needed and no  needed.`;
    console.log(prompt);
  
    try {
      const result = await model.generateContent(prompt);
      const response = await result.response.text();
      console.log(response);

      const cleanedResponse = response.replace(/```json|```/g, "").trim();
      const jsonResponse: AR_AnimalDetails = JSON.parse(cleanedResponse);
      return jsonResponse;

    } catch (error) {
        console.error(error);
        return null;
    }
  }