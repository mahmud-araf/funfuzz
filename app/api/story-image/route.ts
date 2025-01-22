import { NextResponse } from 'next/server';
import OpenAI from 'openai';
import fs from 'fs';
import path from 'path';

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
        const imagesDir = path.join(publicDir, 'story-images');
        
        try {
            if (!fs.existsSync(publicDir)) {
                fs.mkdirSync(publicDir);
            }
            if (!fs.existsSync(imagesDir)) {
                fs.mkdirSync(imagesDir);
            }
        } catch (err) {
            console.error('Error creating directories:', err);
            return NextResponse.json(
                { error: 'Failed to create required directories' },
                { status: 500 }
            );
        }

        // Enhance the concise prompt with illustration requirements
        const enhancedPrompt = `Create a children's book illustration showing: ${prompt}. 
Style requirements:
- Colorful and cheerful children's book illustration
- No text or writing of any kind
- Simple and clear visual elements
- Suitable for young children`;

        // Generate image
        console.log('Generating image for prompt:', enhancedPrompt);
        const response = await openai.images.generate({
            model: "dall-e-3",
            prompt: enhancedPrompt,
            quality: "standard",
            size: "1024x1024",
            style: "natural"
        });

        if (!response.data[0]?.url) {
            throw new Error('No image URL in response');
        }

        // Download and save the image
        const imageUrl = response.data[0].url;
        const imageResponse = await fetch(imageUrl);
        const imageBuffer = Buffer.from(await imageResponse.arrayBuffer());
        const filename = `story-image-${Date.now()}.png`;
        const filePath = path.join(imagesDir, filename);

        try {
            fs.writeFileSync(filePath, imageBuffer);
            console.log('Image file saved:', filename);
        } catch (err) {
            console.error('Error saving image file:', err);
            return NextResponse.json(
                { error: 'Failed to save image file' },
                { status: 500 }
            );
        }

        return NextResponse.json({ filename });
    } catch (error: Error | unknown) {
        console.error('Image generation error:', error);
        return NextResponse.json(
            { 
                error: 'Failed to generate image',
                details: error instanceof Error ? error.message : 'Unknown error'
            },
            { status: 500 }
        );
    }
} 