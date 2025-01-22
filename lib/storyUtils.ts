import { generateChatResponse } from "./openai";
import { Story_Response, StorySection } from "@/types/Story_Type";
import jsPDF from "jspdf";
import  useStory from "@/hooks/useStory";


export const generateVisualPrompt = async (text: string): Promise<string> => {
  try {
    const prompt = `Convert this story section into a single-sentence visual description for an illustration (max 15 words, no complex details, no text or writing in the scene): "${text}"`;
    const response = await generateChatResponse(prompt);
    if (!response) {
      throw new Error("Failed to generate visual prompt");
    }
    return response.replace(/['"]/g, "").trim();
  } catch (error) {
    console.error("Error generating visual prompt:", error);
    // Fallback to a simple extraction if OpenAI fails
    return text.split(".")[0].trim();
  }
};

export const generateStoryImage = async (
  prompt: string,
  currentStoryId: number,
  currentStoryImages: any[] = []
): Promise<string> => {
  // Check if images already exist
  if (currentStoryImages && currentStoryImages.length > 0) {
    return currentStoryImages[0].image_url;
  }

  const { updateStoryImages } = useStory();

  try {
    const response = await fetch("/api/story-image", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error("Failed to generate image");
    }

    const data = await response.json();
    await updateStoryImages(currentStoryId, {
      image_urls: [data.filename],
    });

    return data.filename;
  } catch (error) {
    console.error("Error generating image:", error);
    throw error;
  }
};

export const generatePDF = async (
  storyData: { title: string; content: string },
  sections: StorySection[],
  margin: number = 20
): Promise<Blob> => {
  const pdf = new jsPDF();
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const contentWidth = pageWidth - 2 * margin;
  const imageSize = contentWidth;
  const lineHeight = 7;

  // Title page
  pdf.setFont("times", "bolditalic");
  pdf.setFontSize(24);
  const titleLines = pdf.splitTextToSize(storyData.title, contentWidth);
  const titleY = (pageHeight - titleLines.length * lineHeight) / 2;
  titleLines.forEach((line: string, index: number) => {
    const y = titleY + index * lineHeight;
    const x = (pageWidth - pdf.getTextWidth(line)) / 2;
    pdf.text(line, x, y);
  });

  // Add logo
  try {
    // Create a circular clipping path
    pdf.saveGraphicsState();
    
    const centerX = (pageWidth - 30) / 2 + 15;
    const centerY = pageHeight - 45;
    const radius = 15;
    
    // Draw white background circle
    pdf.setFillColor(255, 255, 255);
    pdf.circle(centerX, centerY, radius, 'F');

    // Draw border
    pdf.setDrawColor(255, 255, 255); 
    pdf.setLineWidth(0.5);
    pdf.circle(centerX, centerY, radius, 'S');

    // Create clipping mask
    pdf.clip('evenodd');

    // Add the image with adjusted position to fit perfectly in the circle
    const imageSize = radius * 2;
    pdf.addImage(
      "/logo.png",
      "PNG",
      centerX - radius, // Left position
      centerY - radius, // Top position
      imageSize, // Width
      imageSize  // Height
    );

    pdf.restoreGraphicsState();
  } catch (error) {
    console.error("Error adding logo to PDF:", error);
  }

  // Add "Created by Funfuzz" text
  pdf.setFont("times", "italic");
  pdf.setFontSize(16);
  const createdByText = "Created by Funfuzz";
  const textWidth = pdf.getTextWidth(createdByText);
  pdf.text(
    createdByText,
    (pageWidth - textWidth) / 2, // Center text horizontally
    pageHeight - 15 // 15px from bottom
  );


  // Add sections with images
  for (const section of sections) {
    pdf.addPage();

    // Add image
    try {
      pdf.addImage(
        `/story-images/${section.image}`,
        "PNG",
        margin,
        margin,
        imageSize,
        imageSize
      );
    } catch (error) {
      console.error("Error adding image to PDF:", error);
    }

    // Add text
    pdf.setFont("times", "normal");
    pdf.setFontSize(12);
    const textY = margin + imageSize + 10;
    const textLines = pdf.splitTextToSize(section.text, contentWidth);
    pdf.text(textLines, margin, textY);
  }

  return pdf.output("blob");
};

export const splitContentIntoSections = (
  content: string,
  maxSections: number = 5
): string[] => {
  const paragraphs = content.split("\n").filter((p) => p.trim());
  const sectionsCount = Math.min(maxSections, paragraphs.length);
  const paragraphsPerSection = Math.ceil(paragraphs.length / sectionsCount);

  const combinedSections: string[] = [];
  for (let i = 0; i < paragraphs.length; i += paragraphsPerSection) {
    const sectionParagraphs = paragraphs.slice(i, i + paragraphsPerSection);
    combinedSections.push(sectionParagraphs.join("\n\n"));
  }

  return combinedSections;
};

// Helper function to count words in a text
const countWords = (text: string): number => {
  return text.trim().split(/\s+/).length;
};

// Helper function to estimate speech duration for a section
// Average speech rate is about 150 words per minute (or 2.5 words per second)
// Adding 20% buffer for pauses and natural speech variations
const estimateSpeechDuration = (text: string): number => {
  const words = countWords(text);
  const wordsPerSecond = 2.5;
  const buffer = 1.2; // 20% buffer
  return (words / wordsPerSecond) * buffer;
};

export const generateStoryVideo = async (
  audioFile: string | null,
  sections: StorySection[],
  currentStory: Story_Response
): Promise<string> => {
  // Check if video already exists
  if (currentStory?.video_url) {
    return currentStory.video_url;
  }

  if (!audioFile) {
    throw new Error("Audio file is required for video generation");
  }

  try {
    // Get audio duration
    const audioResponse = await fetch(`/speeches/${audioFile}`);
    const audioBlob = await audioResponse.blob();
    const totalAudioDuration = await getAudioDuration(audioBlob);

    // Calculate durations for each section based on word count
    const sectionDurations = sections.map(section => estimateSpeechDuration(section.text));
    const totalEstimatedDuration = sectionDurations.reduce((sum, duration) => sum + duration, 0);
    
    // Adjust durations proportionally to match total audio duration
    const durationScale = totalAudioDuration / totalEstimatedDuration;
    const adjustedDurations = sectionDurations.map(duration => duration * durationScale);

    // Prepare clips array
    const clips: any[] = [];
    const textClips: any[] = [];

    // Add background music clip
    clips.push({
      asset: {
        type: "audio",
        src: `${process.env.NEXT_PUBLIC_NGROK_URL}/speeches/${audioFile}`,
        volume: 1.0,
        effect: "fadeOut",
      },
      start: 0,
      length: totalAudioDuration,
    });

    // Add sections with images and text
    let currentTime = 0;
    sections.forEach((section, index) => {
      const sectionDuration = adjustedDurations[index];

      // Add image clip
      clips.push({
        asset: {
          type: "image",
          src: `${process.env.NEXT_PUBLIC_NGROK_URL}/story-images/${section.image}`,
        },
        start: currentTime,
        length: sectionDuration,
        fit: "cover",
        transition: {
          in: "fade",
          out: "fade",
        }
      });

      // Add text clip
      textClips.push({
        asset: {
          type: "text",
          text: section.text,
          font: {
            family: "Times",
            size: 30,
            color: "#000000",
            weight: 500
          },
          background: {
            color: "#ffffff",
            borderRadius: 10,
            padding: 5,
            opacity: 0.5
          },
          alignment: {
            vertical: "center",
            horizontal: "left",
          },
          height: 300
        },
        start: currentTime + 0.5, // Small delay for text appearance
        length: sectionDuration - 0.5,// Slightly shorter than image to ensure smooth transition
        position:"bottom"
      });

      currentTime += sectionDuration;
    });

    // Prepare Shotstack payload
    const payload = {
      timeline: {
        fonts:[
            {
               src:`${process.env.NEXT_PUBLIC_NGROK_URL}/fonts/Times.ttf`,
            }
        ],
        tracks: [
          {
            clips: textClips,
          },
          {
            clips: clips,
          } 
        ],
      },
      output: {
        format: "mp4",
        resolution: "1080",
        fps: 30,
        quality: "high",
      },
    };

    // Send request to video generation API
    const response = await fetch("/api/story-video", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to generate video: ${errorText}`);
    }

    const data = await response.json();
    console.log('Video generation response:', data);
    return data.filename;
  } catch (error) {
    console.error("Error generating video:", error);
    throw error;
  }
};

// Helper function to get audio duration
const getAudioDuration = (audioBlob: Blob): Promise<number> => {
  return new Promise((resolve, reject) => {
    const audio = new Audio();
    audio.src = URL.createObjectURL(audioBlob);
    audio.onloadedmetadata = () => {
      URL.revokeObjectURL(audio.src);
      resolve(audio.duration);
    };
    audio.onerror = reject;
  });
};

export const deleteStoryFiles = async (story: Story_Response): Promise<void> => {
  try {
    // Delete images
    if (story.images && story.images.length > 0) {
      for (const image of story.images) {
        const imagePath = image.image_url.split('/').pop();
        if (imagePath) {
          try {
            await fetch(`/api/delete-file?path=story-images/${imagePath}`, {
              method: 'DELETE'
            });
          } catch (error) {
            console.error(`Failed to delete image: ${imagePath}`, error);
          }
        }
      }
    }

    // Delete audio file
    if (story.audio_url) {
      const audioPath = story.audio_url.split('/').pop();
      if (audioPath) {
        try {
          await fetch(`/api/delete-file?path=speeches/${audioPath}`, {
            method: 'DELETE'
          });
        } catch (error) {
          console.error(`Failed to delete audio: ${audioPath}`, error);
        }
      }
    }

    // Delete PDF file
    if (story.pdf_url) {
      const pdfPath = story.pdf_url.split('/').pop();
      if (pdfPath) {
        try {
          await fetch(`/api/delete-file?path=pdfs/${pdfPath}`, {
            method: 'DELETE'
          });
        } catch (error) {
          console.error(`Failed to delete PDF: ${pdfPath}`, error);
        }
      }
    }

    // Delete video file
    if (story.video_url) {
      const videoPath = story.video_url.split('/').pop();
      if (videoPath) {
        try {
          await fetch(`/api/delete-file?path=videos/${videoPath}`, {
            method: 'DELETE'
          });
        } catch (error) {
          console.error(`Failed to delete video: ${videoPath}`, error);
        }
      }
    }
  } catch (error) {
    console.error('Error deleting story files:', error);
    throw error;
  }
};
