import OpenAI from "openai";
import { z } from "zod";
import { zodResponseFormat } from "openai/helpers/zod";
const openai = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true
});

const StorySchema = z.object({
    title: z.string(),
    content: z.string()
});

export async function generateStory(prompt: string) {
    const systemPrompt = {
        role: "system" as const,
        content: "You are a creative children's story writer. Keep the story child-friendly, easy to understand, and with a positive message. title should not be more than 10 words. and the content should not be more than 400 words."
    };

    const userPrompt = {
        role: "user" as const,
        content: prompt
    };

    const completion = await openai.beta.chat.completions.parse({
        model: "gpt-4o-2024-08-06",
        messages: [systemPrompt, userPrompt],   
        response_format: zodResponseFormat(StorySchema, "story")
    });

    const response = completion.choices[0].message.parsed;
    return response;
}

export async function generateChatResponse(prompt: string) {
    const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
    });

    return completion.choices[0].message.content;
}

export async function generateSpeech(prompt: string) {
    try {
        const response = await fetch('/api/speech', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ prompt }),
        });

        if (!response.ok) {
            throw new Error('Failed to generate speech');
        }

        const data = await response.json();
        return data.filename;
    } catch (error) {
        console.error('Error generating speech:', error);
        throw error;
    }
}
