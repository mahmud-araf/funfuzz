"use client";

import { useState, useRef, useEffect } from 'react';
import { generateStory, generateSpeech, generateChatResponse } from '@/lib/openai';
import { FaRedo, FaDragon, FaBook, FaLaughBeam, FaPaw, FaRobot, FaMagic, FaTree, FaCrown, FaRocket, FaUserAstronaut, FaPlay, FaPause, FaStop, FaFilePdf } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { sriracha } from '@/lib/font';
import jsPDF from 'jspdf';
import useStory from '@/hooks/useStory';
import { Story_Response } from '@/types/Story_Type';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';

interface StoryType {
  name: string;
  icon: React.ReactNode;
}

interface StoryData {
  title: string;
  content: string;
}

const storyTypes: StoryType[] = [
  // First Row
  { name: 'Adventure', icon: <FaDragon className="w-6 h-6" /> },
  { name: 'Magic', icon: <FaMagic className="w-6 h-6" /> },
  { name: 'Animals', icon: <FaPaw className="w-6 h-6" /> },
  { name: 'Sci-Fi', icon: <FaRocket className="w-6 h-6" /> },
  { name: 'Fairy Tale', icon: <FaCrown className="w-6 h-6" /> },
  // Second Row
  { name: 'Nature', icon: <FaTree className="w-6 h-6" /> },
  { name: 'Educational', icon: <FaBook className="w-6 h-6" /> },
  { name: 'Robots', icon: <FaRobot className="w-6 h-6" /> },
  { name: 'Funny', icon: <FaLaughBeam className="w-6 h-6" /> },
  { name: 'Space', icon: <FaUserAstronaut className="w-6 h-6" /> },
];

interface StorySection {
  text: string;
  image: string;
}

export default function StoryGenerator() {
  const [prompt, setPrompt] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [storyData, setStoryData] = useState<StoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
  const [audioFile, setAudioFile] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [currentStory, setCurrentStory] = useState<Story_Response | null>(null);
  const { createStory, updateStoryAudio, updateStoryImages, updateStoryPdf, getStory } = useStory();
  const searchParams = useSearchParams();

  useEffect(() => {
    const storyId = searchParams.get('id');
    if (storyId) {
      loadExistingStory(parseInt(storyId));
    }
  }, [searchParams]);

  const loadExistingStory = async (id: number) => {
    try {
      const story = await getStory(id);
      setCurrentStory(story);
      setStoryData({
        title: story.title,
        content: story.content
      });

      // If story has audio, set it up
      if (story.audio_url) {
        setAudioFile(story.audio_url);
        if (audioRef.current) {
          audioRef.current.src = `/speech/${story.audio_url}`;
        }
      }
    } catch (error) {
      console.error('Error loading story:', error);
      toast.error(
        <div className="flex items-center gap-2">
          <span>Failed to load story</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
    }
  };

  const handleTypeClick = (typeName: string) => {
    setSelectedTypes(prev =>
      prev.includes(typeName)
        ? prev.filter(t => t !== typeName)
        : [...prev, typeName]
    );
  };

  const handleGenerateStory = async () => {
    if (!prompt || selectedTypes.length === 0) return;

    setIsLoading(true);
    setAudioFile(null);
    try {
      const enhancedPrompt = `Create a child-friendly ${selectedTypes.join(', ')} story about: ${prompt}`;
      const storyResponse = await generateStory(enhancedPrompt);
      
      if (!storyResponse) {
        throw new Error('Failed to generate story');
      }

      // Create story in database
      const createdStory = await createStory({
        title: storyResponse?.title,
        content: storyResponse?.content
      });
      
      setCurrentStory(createdStory);
      setStoryData({
        title: createdStory.title,
        content: createdStory.content
      });
    } catch (error) {
      console.error('Error generating story:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegenerate = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setAudioFile(null);
    setStoryData(null);
    setCurrentStory(null);
  };

  const handlePlayVoice = async () => {
    if (!storyData || !currentStory) return;

    // Check if audio already exists
    if (currentStory.audio_url || audioFile) {
      if (audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          try {
            const audioPath = currentStory.audio_url || audioFile;
            // Only set src if it's not already set or if it's empty
            if (!audioRef.current.src || audioRef.current.src.endsWith('/speech/')) {
              audioRef.current.src = `/speech/${audioPath}`;
            }
            await audioRef.current.play();
            setIsPlaying(true);
          } catch (error) {
            console.error('Error playing audio:', error);
          }
        }
      }
      return;
    }

    setIsGeneratingVoice(true);
    try {
      const filename = await generateSpeech(storyData.content);
      await updateStoryAudio(currentStory.id, filename);
      
      // Refetch story to get updated data
      const updatedStory = await getStory(currentStory.id);
      setCurrentStory(updatedStory);
      
      setAudioFile(filename);
      
      if (audioRef.current) {
        audioRef.current.src = `/speech/${filename}`;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error('Error playing audio:', error);
          setTimeout(async () => {
            try {
              await audioRef.current?.play();
              setIsPlaying(true);
            } catch (retryError) {
              console.error('Error retrying audio play:', retryError);
            }
          }, 1000);
        }
      }
    } catch (error: any) {
      console.error('Error generating speech:', error);
      const errorMessage = error.response?.data?.error || error.message || 'Failed to generate speech';
      alert(`Error: ${errorMessage}`);
    } finally {
      setIsGeneratingVoice(false);
    }
  };

  const handleStopVoice = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  const generateStoryImage = async (prompt: string) => {
    if (!currentStory) return;

    // Check if images already exist
    if (currentStory.images && currentStory.images.length > 0) {
      return currentStory.images[0].image_url;
    }

    try {
      const response = await fetch('/api/story-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      const imageUrl = `/story-images/${data.filename}`;
      
      // Update story with new image
      await updateStoryImages(currentStory.id, {
        image_urls: [imageUrl]
      });

      return data.filename;
    } catch (error) {
      console.error('Error generating image:', error);
      throw error;
    }
  };

  const generateVisualPrompt = async (text: string) => {
    try {
      const prompt = `Convert this story section into a single-sentence visual description for an illustration (max 15 words, no complex details, no text or writing in the scene): "${text}"`;
      const response = await generateChatResponse(prompt);
      if (!response) {
        throw new Error('Failed to generate visual prompt');
      }
      return response.replace(/['"]/g, '').trim();
    } catch (error) {
      console.error('Error generating visual prompt:', error);
      // Fallback to a simple extraction if OpenAI fails
      return text.split('.')[0].trim();
    }
  };

  const generatePDF = async () => {
    if (!storyData || !currentStory) return;

    // Check if PDF already exists
    if (currentStory.pdf_url) {
        window.open(`/pdfs/${currentStory.pdf_url}`, '_blank');
        return;
    }

    setIsGeneratingPDF(true);
    try {
        const pdf = new jsPDF();
        const pageWidth = pdf.internal.pageSize.getWidth();
        const pageHeight = pdf.internal.pageSize.getHeight();
        const margin = 20;
        const contentWidth = pageWidth - 2 * margin;
        const imageSize = contentWidth;
        const lineHeight = 7;

        // Title page
        pdf.setFont("times", "bolditalic");
        pdf.setFontSize(24);
        const titleLines = pdf.splitTextToSize(storyData.title, contentWidth);
        const titleY = (pageHeight - titleLines.length * lineHeight) / 2;
        titleLines.forEach((line: string, index: number) => {
            const y = titleY + (index * lineHeight);
            const x = (pageWidth - pdf.getTextWidth(line)) / 2;
            pdf.text(line, x, y);
        });

        // Split content into sections (paragraphs)
        const paragraphs = storyData.content.split('\n').filter(p => p.trim());
        
        // Combine paragraphs into maximum 5 sections
        const maxSections = 5;
        const sectionsCount = Math.min(maxSections, paragraphs.length);
        const paragraphsPerSection = Math.ceil(paragraphs.length / sectionsCount);
        
        const combinedSections: string[] = [];
        for (let i = 0; i < paragraphs.length; i += paragraphsPerSection) {
            const sectionParagraphs = paragraphs.slice(i, i + paragraphsPerSection);
            combinedSections.push(sectionParagraphs.join('\n\n'));
        }
        
        // Generate images for each section
        const sections: StorySection[] = [];
        for (const section of combinedSections) {
            const visualPrompt = await generateVisualPrompt(section);
            const imageFilename = await generateStoryImage(visualPrompt);
            sections.push({
                text: section,
                image: imageFilename
            });
        }

        // Add sections with images
        for (const section of sections) {
            pdf.addPage();

            // Add image
            try {
                pdf.addImage(
                    `/story-images/${section.image}`,
                    'PNG',
                    margin,
                    margin,
                    imageSize,
                    imageSize
                );
            } catch (error) {
                console.error('Error adding image to PDF:', error);
            }

            // Add text
            pdf.setFont("times", "normal");
            pdf.setFontSize(12);
            const textY = margin + imageSize + 10;
            const textLines = pdf.splitTextToSize(section.text, contentWidth);
            pdf.text(textLines, margin, textY);
        }

        // Save PDF and update story
        const pdfFileName = `${storyData.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
        
        // Save PDF to public directory
        const pdfBlob = pdf.output('blob');
        const formData = new FormData();
        formData.append('file', pdfBlob);
        formData.append('filename', pdfFileName);

        // Upload to frontend public directory
        const uploadResponse = await fetch('/api/upload/pdf', {
            method: 'POST',
            body: formData
        });

        if (!uploadResponse.ok) {
            throw new Error('Failed to save PDF');
        }

        // Update story with PDF URL
        await updateStoryPdf(currentStory.id, pdfFileName);
        
        // Refetch story to get updated data
        const updatedStory = await getStory(currentStory.id);
        setCurrentStory(updatedStory);

        // Open the PDF in a new tab
        window.open(`/pdfs/${pdfFileName}`, '_blank');
    } catch (error) {
        console.error('Error generating PDF:', error);
        toast.error(
            <div className="flex items-center gap-2">
                <span>Failed to generate PDF. Please try again.</span>
            </div>,
            {
                position: "bottom-right",
                autoClose: 3000,
            }
        );
    } finally {
        setIsGeneratingPDF(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--third-bg)] py-6 md:py-12">
      <div className="max-w-4xl mx-auto px-2 md:px-6">
        {!storyData && !searchParams.get('id') ? (
          <div className="space-y-8 bg-white rounded-2xl shadow-lg p-8">
            <h2 className={`text-4xl font-bold text-[var(--sec-bg)] text-center mb-8 ${sriracha.className}`}>Story Generator</h2>
            
            <div>
              <label className="block text-lg font-medium mb-3 text-[var(--sec-bg)]">Select Story Types:</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {storyTypes.map((type) => (
                  <Button
                    key={type.name}
                    onClick={() => handleTypeClick(type.name)}
                    variant="outline"
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-transform transform hover:scale-105 ${
                      selectedTypes.includes(type.name)
                        ? 'bg-[var(--sec-bg)] text-white hover:bg-[var(--sec-bg)] hover:text-white'
                        : 'bg-transparent border-[var(--sec-bg)] text-[var(--sec-bg)] hover:bg-transparent hover:text-[var(--sec-bg)]'
                    }`}
                  >
                    {type.icon}
                    <span>{type.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium mb-3 text-[var(--sec-bg)]">Your Story Idea:</label>
              <textarea
                value={prompt}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setPrompt(e.target.value)}
                placeholder="Tell me a story about..."
                className="w-full min-h-[150px] p-4 rounded-lg border-2 border-[var(--sec-bg)] focus:border-[var(--sec-bg)] focus:outline-none text-[var(--sec-bg)] bg-white placeholder-gray-400 transition-all"
              />
            </div>

            <Button
              onClick={handleGenerateStory}
              disabled={isLoading || !prompt || selectedTypes.length === 0}
              className={`w-full py-6 text-lg font-medium transform hover:scale-105 ${
                isLoading || !prompt || selectedTypes.length === 0
                  ? 'bg-slate-300 text-slate-700'
                  : 'bg-transparent border-2 border-[var(--sec-bg)] text-[var(--sec-bg)] hover:bg-[var(--sec-bg)] hover:text-white'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creating Your Story...
                </>
              ) : (
                'Generate Story'
              )}
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-8 relative">
            <div className="flex flex-col gap-4">
              <div className="flex justify-end gap-2">
                <Button
                  onClick={handlePlayVoice}
                  variant="outline"
                  size="icon"
                  disabled={isGeneratingVoice}
                  className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                >
                  {isGeneratingVoice ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : isPlaying ? (
                    <FaPause className="h-5 w-5" />
                  ) : (
                    <FaPlay className="h-5 w-5" />
                  )}
                </Button>
                {isPlaying && (
                  <Button
                    onClick={handleStopVoice}
                    variant="outline"
                    size="icon"
                    className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                  >
                    <FaStop className="h-5 w-5" />
                  </Button>
                )}
                <Button
                  onClick={generatePDF}
                  variant="outline"
                  size="icon"
                  disabled={isGeneratingPDF}
                  className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                >
                  {isGeneratingPDF ? (
                    <Loader2 className="h-5 w-5 animate-spin" />
                  ) : (
                    <FaFilePdf className="h-5 w-5" />
                  )}
                </Button>
                <Button
                  onClick={handleRegenerate}
                  variant="outline"
                  size="icon"
                  className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                >
                  <FaRedo className="h-5 w-5" />
                </Button>
              </div>
              <h3 className={`text-3xl font-bold text-[var(--sec-bg)] pb-4 ${sriracha.className}`}>{storyData?.title}</h3>
            </div>
            
            <div className="prose max-w-none text-lg leading-relaxed text-[var(--sec-bg)]">
              {storyData?.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">{paragraph}</p>
              ))}
            </div>

            <audio 
              ref={audioRef} 
              onEnded={() => setIsPlaying(false)} 
              className="hidden" 
            />
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
} 