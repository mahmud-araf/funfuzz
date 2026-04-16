import { NextRequest, NextResponse } from 'next/server';
import { writeFile } from 'fs/promises';
import path from 'path';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as Blob;
        const filename = formData.get('filename') as string;

        if (!file || !filename) {
            return NextResponse.json(
                { error: 'File and filename are required' },
                { status: 400 }
            );
        }

        // Convert blob to buffer
        const buffer = Buffer.from(await file.arrayBuffer());

        // Create path to save file
        const publicDir = path.join(process.cwd(), 'public', 'pdfs');
        const filePath = path.join(publicDir, filename);

        // Write file
        await writeFile(filePath, buffer);

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error saving PDF:', error);
        return NextResponse.json(
            { error: 'Failed to save PDF' },
            { status: 500 }
        );
    }
} 