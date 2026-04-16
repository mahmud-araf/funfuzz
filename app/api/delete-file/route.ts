import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';


export async function DELETE(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const filePath = searchParams.get('path');

        if (!filePath) {
            return NextResponse.json(
                { error: 'File path is required' },
                { status: 400 }
            );
        }

        const fullPath = path.join(process.cwd(), 'public', filePath);

        // Check if file exists
        if (!fs.existsSync(fullPath)) {
            return NextResponse.json(
                { message: 'File not found' },
                { status: 404 }
            );
        }

        // Delete the file
        fs.unlinkSync(fullPath);

        return NextResponse.json(
            { message: 'File deleted successfully' },
            { status: 200 }
        );
    } catch (error: Error | unknown) {
        console.error('Error deleting file:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to delete file' },
            { status: 500 }
        );
    }
} 