import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: Request) {
    try {
        const payload = await request.json();
        // console.log(JSON.stringify(payload, null, 2));

        console.log('Starting video generation process...');

        // Send request to Shotstack API
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

        try {
            const response = await fetch(process.env.NEXT_PUBLIC_SHOTSTACK_API_URL!, {
                method: 'POST',
                headers: {
                    'x-api-key': process.env.NEXT_PUBLIC_SHOTSTACK_API_KEY!,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload),
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            const responseText = await response.text();

            if (!response.ok) {
                throw new Error(`Failed to submit video generation job: ${response.status} ${responseText}`);
            }

            const data = JSON.parse(responseText);
            const renderId = data.response.id;
            console.log('Render ID:', renderId);

            // Poll for video completion
            let videoUrl = null;
            for (let i = 0; i < 10; i++) {
                console.log(`Polling attempt ${i + 1}/10`);
                const pollResponse = await fetch(`${process.env.NEXT_PUBLIC_SHOTSTACK_API_URL}/${renderId}`, {
                    headers: {
                        'x-api-key': process.env.NEXT_PUBLIC_SHOTSTACK_API_KEY!
                    }
                });

                if (!pollResponse.ok) {
                    const pollErrorText = await pollResponse.text();
                    throw new Error(`Failed to poll video status: ${pollResponse.status} ${pollErrorText}`);
                }

                const pollData = await pollResponse.json();
                console.log('Poll status:', pollData.response.status);
                
                if (pollData.response.status === 'done') {
                    videoUrl = pollData.response.url;
                    console.log('Video URL:', videoUrl);
                    break;
                } else if (pollData.response.status === 'failed') {
                    throw new Error(`Video generation failed: ${JSON.stringify(pollData.response)}`);
                }

                await new Promise(resolve => setTimeout(resolve, 15000));
            }

            if (!videoUrl) {
                throw new Error('Video generation timed out');
            }

            console.log('Starting video download...');
            // Download the video
            const videoResponse = await fetch(videoUrl);
            if (!videoResponse.ok) {
                throw new Error(`Failed to download video: ${videoResponse.status}`);
            }
            console.log('Video download response status:', videoResponse.status);

            const videoBuffer = await videoResponse.arrayBuffer();
            console.log('Video buffer size:', videoBuffer.byteLength);

            // Ensure videos directory exists
            const videosDir = path.join(process.cwd(), 'public', 'videos');
            if (!fs.existsSync(videosDir)) {
                console.log('Creating videos directory...');
                fs.mkdirSync(videosDir, { recursive: true });
            }

            // Generate unique filename
            const filename = `story_${Date.now()}.mp4`;
            const filePath = path.join(videosDir, filename);
            console.log('Saving video to:', filePath);

            try {
                // Save the video asynchronously using streams for better performance
                const writeStream = fs.createWriteStream(filePath);
                await new Promise((resolve, reject) => {
                    writeStream.write(Buffer.from(videoBuffer), (error) => {
                        if (error) {
                            reject(error);
                        } else {
                            writeStream.end();
                            resolve(undefined);
                        }
                    });

                    writeStream.on('error', reject);
                    writeStream.on('finish', resolve);
                });
                
                console.log('Video saved successfully');
            } catch (writeError: Error | unknown) {
                console.error('Error writing file:', writeError);
                throw writeError;
            }

            console.log('Sending response with filename:', filename);
            return NextResponse.json({ filename });
        } catch (error: Error | unknown) {
            console.error('Error in video generation:', error);
            console.error('Error details:', error instanceof Error ? error.message : 'Unknown error');
            console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
            return NextResponse.json(
                { error: error instanceof Error ? error.message : 'Failed to generate video' },
                { status: 500 }
            );
        }
    } catch (error: Error | unknown) {
        console.error('Error in video generation:', error);
        console.error('Error details:', error instanceof Error ? error.message : 'Unknown error');
        console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Failed to generate video' },
            { status: 500 }
        );
    }
}