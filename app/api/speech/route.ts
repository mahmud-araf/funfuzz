import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

// Make sure we're using the correct API key
const openai = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { prompt } = await req.json();
        
        if (!prompt) {
            return NextResponse.json(
                { error: 'Prompt is required' },
                { status: 400 }
            );
        }

        // Create directory if it doesn't exist
        const publicDir = path.join(process.cwd(), 'public');
        const speechDir = path.join(publicDir, 'speeches');
        
        try {
            if (!fs.existsSync(publicDir)) {
                fs.mkdirSync(publicDir);
            }
            if (!fs.existsSync(speechDir)) {
                fs.mkdirSync(speechDir);
            }
        } catch (err) {
            console.error('Error creating directories:', err);
            return NextResponse.json(
                { error: 'Failed to create required directories' },
                { status: 500 }
            );
        }

        // Generate speech
        console.log('Generating speech for prompt');
        const response = await openai.audio.speech.create({
            model: "tts-1",
            voice: "nova",
            input: prompt,
            speed: 0.9,
        });

        if (!response) {
            throw new Error('No response from OpenAI');
        }

        // Convert to buffer and save
        const buffer = Buffer.from(await response.arrayBuffer());
        const filename = `speech-${Date.now()}.mp3`;
        const filePath = path.join(speechDir, filename);

        try {
            fs.writeFileSync(filePath, buffer);
            console.log('Speech file saved:', filename);
        } catch (err) {
            console.error('Error saving file:', err);
            return NextResponse.json(
                { error: 'Failed to save audio file' },
                { status: 500 }
            );
        }

        return NextResponse.json({ filename });
    } catch (error: Error | unknown) {
        console.error('Speech generation error:', error);
        return NextResponse.json(
            { 
                error: 'Failed to generate speech',
                details: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
} 