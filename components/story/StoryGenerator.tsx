"use client";

import { useState, useRef, useEffect } from "react";
import { generateStory, generateSpeech } from "@/lib/openai";
import {
  FaRedo,
  FaDragon,
  FaBook,
  FaLaughBeam,
  FaPaw,
  FaRobot,
  FaMagic,
  FaTree,
  FaCrown,
  FaRocket,
  FaUserAstronaut,
  FaPlay,
  FaPause,
  FaStop,
  FaFilePdf,
  FaVideo,
} from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { sriracha } from "@/lib/font";
import useStory from "@/hooks/useStory";
import {
  Story_Response,
  StoryType,
  StoryData,
  StorySection,
} from "@/types/Story_Type";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSearchParams } from "next/navigation";
import {
  generateVisualPrompt,
  generateStoryImage,
  generatePDF,
  splitContentIntoSections,
  generateStoryVideo
} from "@/lib/storyUtils";

const storyTypes: StoryType[] = [
  // First Row
  { name: "Adventure", icon: <FaDragon className="w-6 h-6" /> },
  { name: "Magic", icon: <FaMagic className="w-6 h-6" /> },
  { name: "Animals", icon: <FaPaw className="w-6 h-6" /> },
  { name: "Sci-Fi", icon: <FaRocket className="w-6 h-6" /> },
  { name: "Fairy Tale", icon: <FaCrown className="w-6 h-6" /> },
  // Second Row
  { name: "Nature", icon: <FaTree className="w-6 h-6" /> },
  { name: "Educational", icon: <FaBook className="w-6 h-6" /> },
  { name: "Robots", icon: <FaRobot className="w-6 h-6" /> },
  { name: "Funny", icon: <FaLaughBeam className="w-6 h-6" /> },
  { name: "Space", icon: <FaUserAstronaut className="w-6 h-6" /> },
];

export default function StoryGenerator() {
  const [prompt, setPrompt] = useState("");
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [storyData, setStoryData] = useState<StoryData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGeneratingVoice, setIsGeneratingVoice] = useState(false);
  const [audioFile, setAudioFile] = useState<string | null>(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isGeneratingVideo, setIsGeneratingVideo] = useState(false);
  const [currentStory, setCurrentStory] = useState<Story_Response | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const {
    createStory,
    updateStoryAudio,
    updateStoryPdf,
    updateStoryVideo,
    updateStoryImages,
    getStory,
  } = useStory();
  const searchParams = useSearchParams();
  

  useEffect(() => {
    const storyId = searchParams.get("id");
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
        content: story.content,
      });

      if (story.audio_url) {
        setAudioFile(story.audio_url);
        if (audioRef.current) {
          audioRef.current.src = `/speeches/${story.audio_url}`;
        }
      }
    } catch (error) {
      console.error("Error loading story:", error);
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
    setSelectedTypes((prev) =>
      prev.includes(typeName)
        ? prev.filter((t) => t !== typeName)
        : [...prev, typeName]
    );
  };

  const handleGenerateStory = async () => {
    if (!prompt || selectedTypes.length === 0) return;

    setIsLoading(true);
    setAudioFile(null);
    try {
      const enhancedPrompt = `Create a child-friendly ${selectedTypes.join(
        ", "
      )} story about: ${prompt}`;
      const storyResponse = await generateStory(enhancedPrompt);

      if (!storyResponse) {
        throw new Error("Failed to generate story");
      }

      const createdStory = await createStory({
        title: storyResponse?.title,
        content: storyResponse?.content,
      });

      setCurrentStory(createdStory);
      setStoryData({
        title: createdStory.title,
        content: createdStory.content,
      });
    } catch (error) {
      console.error("Error generating story:", error);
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

    if (currentStory.audio_url || audioFile) {
      if (audioRef.current) {
        if (isPlaying) {
          audioRef.current.pause();
          setIsPlaying(false);
        } else {
          try {
            const audioPath = currentStory.audio_url || audioFile;
            if (
              !audioRef.current.src ||
              audioRef.current.src.endsWith("/speeches/")
            ) {
              audioRef.current.src = `/speeches/${audioPath}`;
            }
            await audioRef.current.play();
            setIsPlaying(true);
          } catch (error) {
            console.error("Error playing audio:", error);
          }
        }
      }
      return;
    }

    setIsGeneratingVoice(true);
    try {
      const filename = await generateSpeech(storyData.content);
      await updateStoryAudio(currentStory.id, filename);
      const updatedStory = await getStory(currentStory.id);
      setCurrentStory(updatedStory);
      setAudioFile(filename);

      if (audioRef.current) {
        audioRef.current.src = `/speeches/${filename}`;
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.error("Error playing audio:", error);
          setTimeout(async () => {
            try {
              await audioRef.current?.play();
              setIsPlaying(true);
            } catch (retryError) {
              console.error("Error retrying audio play:", retryError);
            }
          }, 1000);
        }
      }
    } catch (error: Error | unknown) {
      console.error("Error generating speech:", error);
      const errorMessage =
        error instanceof Error
          ? error.message
          : "Failed to generate speech";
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

  const handleGeneratePDF = async () => {
    if (!storyData || !currentStory) return;

    if (currentStory.pdf_url) {
      window.open(`/pdfs/${currentStory.pdf_url}`, "_blank");
      return;
    }

    setIsGeneratingPDF(true);
    try {
      const sections = splitContentIntoSections(storyData.content);
      const storyParts: StorySection[] = [];
      
      // Only generate new images if there are no existing images
      if(!currentStory?.images || currentStory.images.length === 0 || currentStory.images.length < sections.length) {

        for (const section of sections) {
          const visualPrompt = await generateVisualPrompt(section);
          const imageFilename = await generateStoryImage(
            visualPrompt,
            currentStory.id,
            currentStory.images
          );
          await updateStoryImages(currentStory.id, {
            image_urls: [imageFilename],
          });
          storyParts.push({
            text: section,
            image: imageFilename,
          });
        }
      } else {
        // Use existing images
        for(let i = 0; i < sections.length; i++) {
          storyParts.push({
            text: sections[i],
            image: currentStory.images[i].image_url,
          });
        } 
      }

      const pdfBlob = await generatePDF(storyData, storyParts);
      const pdfFileName = `${storyData.title
        .replace(/[^a-z0-9]/gi, "_")
        .toLowerCase()}.pdf`;

      const formData = new FormData();
      formData.append("file", pdfBlob);
      formData.append("filename", pdfFileName);

      const uploadResponse = await fetch("/api/upload/pdf", {
        method: "POST",
        body: formData,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to save PDF");
      }

      await updateStoryPdf(currentStory.id, pdfFileName);
      const updatedStory = await getStory(currentStory.id);
      setCurrentStory(updatedStory);
        
      window.open(`/pdfs/${pdfFileName}`, "_blank");
    } catch (error) {
      console.error("Error generating PDF:", error);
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

  const handleGenerateVideo = async () => {
    if (!storyData || !currentStory) return;

    setIsGeneratingVideo(true);

    try {
      // Check if audio is available and generate if needed
      let currentAudioFile = audioFile;
      if (!currentAudioFile) {
        const filename = await generateSpeech(storyData.content);
        await updateStoryAudio(currentStory.id, filename);
        const updatedStory = await getStory(currentStory.id);
        setCurrentStory(updatedStory);
        setAudioFile(filename);
        currentAudioFile = filename;
      }

      const sections = splitContentIntoSections(storyData.content);
      const storyParts: StorySection[] = [];

      // Check if images are available
      if (!currentStory?.images || currentStory.images.length === 0 || currentStory.images.length < sections.length) {

        for (const section of sections) {
          const visualPrompt = await generateVisualPrompt(section);
          const imageFilename = await generateStoryImage(
            visualPrompt,
            currentStory.id,
            currentStory.images
          );
          await updateStoryImages(currentStory.id, {
            image_urls: [imageFilename],
          });
          storyParts.push({
            text: section,
            image: imageFilename,
          });
        }
      } else {
        for(let i = 0; i < sections.length; i++) {
          storyParts.push({
            text: sections[i],
            image: currentStory.images[i].image_url,
          });
        }
      }
      
      const videoFilename = await generateStoryVideo(
        currentAudioFile,
        storyParts,
        currentStory
      );

      if (!videoFilename) {
        throw new Error('No video filename received from server');
      }

      await updateStoryVideo(currentStory.id, videoFilename);
      const updatedStory = await getStory(currentStory.id);
      setCurrentStory(updatedStory);

      // Check if the video file exists
      try {
        const videoResponse = await fetch(`/videos/${videoFilename}`);
        if (!videoResponse.ok) {
          throw new Error('Generated video file not found');
        }
      } catch (error) {
        console.error('Error checking video file:', error);
        throw new Error('Failed to access generated video');
      }

      // Open in a new tab after a short delay to ensure the file is ready
      setTimeout(() => {
        window.open(`/videos/${videoFilename}`, "_blank");
      }, 1000);

    } catch (error: Error | unknown) {
      console.error("Error generating video:", error);
      toast.error(
        <div className="flex items-center gap-2">
          <span>{'Failed to generate video. Please try again.'}</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
    } finally {
      setIsGeneratingVideo(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--third-bg)] py-6 md:py-12 mt-16">
      <div className="max-w-4xl mx-auto px-2 md:px-6">
        {!storyData && !searchParams.get("id") ? (
          <div className="space-y-8 bg-white rounded-2xl shadow-lg p-8">
            <h2
              className={`text-4xl font-bold text-[var(--sec-bg)] text-center mb-8 ${sriracha.className}`}
            >
              Story Generator
            </h2>

            <div>
              <label className="block text-lg font-medium mb-3 text-[var(--sec-bg)]">
                Select Story Types:
              </label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                {storyTypes.map((type) => (
                  <Button
                    key={type.name}
                    onClick={() => handleTypeClick(type.name)}
                    variant="outline"
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-transform transform hover:scale-105 ${
                      selectedTypes.includes(type.name)
                        ? "bg-[var(--sec-bg)] text-white hover:bg-[var(--sec-bg)] hover:text-white"
                        : "bg-transparent border-[var(--sec-bg)] text-[var(--sec-bg)] hover:bg-transparent hover:text-[var(--sec-bg)]"
                    }`}
                  >
                    {type.icon}
                    <span>{type.name}</span>
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-lg font-medium mb-3 text-[var(--sec-bg)]">
                Your Story Idea:
              </label>
              <textarea
                value={prompt}
                onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                  setPrompt(e.target.value)
                }
                placeholder="Tell me a story about..."
                className="w-full min-h-[150px] p-4 rounded-lg border-2 border-[var(--sec-bg)] focus:border-[var(--sec-bg)] focus:outline-none text-[var(--sec-bg)] bg-white placeholder-gray-400 transition-all"
              />
            </div>

            <Button
              onClick={handleGenerateStory}
              disabled={isLoading || !prompt || selectedTypes.length === 0}
              className={`w-full py-6 text-lg font-medium transform hover:scale-105 ${
                isLoading || !prompt || selectedTypes.length === 0
                  ? "bg-slate-300 text-slate-700"
                  : "bg-transparent border-2 border-[var(--sec-bg)] text-[var(--sec-bg)] hover:bg-[var(--sec-bg)] hover:text-white"
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creating Your Story...
                </>
              ) : (
                "Generate Story"
              )}
            </Button>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg relative">
            <div className="sticky rounded-t-2xl top-[3.5rem] md:top-[4.5rem] bg-white z-40 p-8 pb-2 border-b-2 border-[var(--third-bg)]">
              <div className="flex flex-col gap-4">
                <div className="flex justify-end gap-2">
                  <Button
                    onClick={handlePlayVoice}
                    variant="outline"
                    size="icon"
                    disabled={isGeneratingVideo || isGeneratingVoice}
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
                      disabled={isGeneratingVideo || isGeneratingVoice}
                      className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                    >
                      <FaStop className="h-5 w-5" />
                    </Button>
                  )}
                  <Button
                    onClick={handleGeneratePDF}
                    variant="outline"
                    size="icon"
                    disabled={isGeneratingVideo || isGeneratingPDF}
                    className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                  >
                    {isGeneratingPDF ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <FaFilePdf className="h-5 w-5" />
                    )}
                  </Button>
                  <Button
                    onClick={handleGenerateVideo}
                    variant="outline"
                    size="icon"
                    disabled={isGeneratingPDF || isGeneratingVoice || isGeneratingVideo}
                    className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                  >
                    {isGeneratingVideo ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <FaVideo className="h-5 w-5" />
                    )}
                  </Button>
                  {!searchParams.get("id") && (
                    <Button
                      onClick={handleRegenerate}
                      variant="outline"
                      size="icon"
                      disabled={isGeneratingVideo || isGeneratingPDF || isGeneratingVoice}
                      className="rounded-full bg-[var(--sec-bg)] hover:bg-[var(--sec-bg)/90] text-white border-none transform hover:scale-110"
                    >
                      <FaRedo className="h-5 w-5" />
                    </Button>
                  )}
                </div>
                <h3
                  className={`text-xl md:text-3xl font-bold text-[var(--sec-bg)] ${sriracha.className}`}
                >
                  {storyData?.title}
                </h3>
              </div>
            </div>

            <div className="p-4 md:p-8 pt-4 mt-4 md:mt-1">
              <div className="prose max-w-none text-sm lg:text-lg leading-relaxed text-[var(--sec-bg)]">
                {storyData?.content.split("\n").map((paragraph, index) => (
                  <p key={index} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>

              <audio
                ref={audioRef}
                onEnded={() => setIsPlaying(false)}
                className="hidden"
              />
            </div>
          </div>
        )}
      </div>
      <ToastContainer />
    </div>
  );
}
