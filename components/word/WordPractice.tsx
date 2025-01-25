/* eslint-disable @typescript-eslint/no-namespace */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */

"use client";

import { useEffect, useState, useRef, CSSProperties } from "react";
import { open_sans } from "@/lib/font";
import { useSearchParams, useRouter } from "next/navigation";
import useWord from "@/hooks/useWord";
import LoadingComponent from "../LoadingComponent";
import dynamic from "next/dynamic";
import { Word_Response } from "@/types/Word_Type";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { analyzeHandwriting } from "@/lib/openai";

// Type declarations for CanvasDraw
interface CanvasDrawProps {
    brushRadius?: number;
    brushColor?: string;
    canvasWidth?: number;
    canvasHeight?: number;
    className?: string;
    lazyRadius?: number;
    hideGrid?: boolean;
    style?: CSSProperties;
    immediateLoading?: boolean;
}

interface CanvasDrawMethods {
    clear: () => void;
    undo: () => void;
    getSaveData: () => string;
    loadSaveData: (saveData: string, immediate: boolean) => void;
    getDataURL: () => string;
}

type CanvasDrawType = React.ForwardRefExoticComponent<CanvasDrawProps & React.RefAttributes<CanvasDrawMethods>>;

// Dynamically import CanvasDraw to avoid SSR issues
const CanvasDraw = dynamic(() => import('react-canvas-draw'), {
    ssr: false
}) as CanvasDrawType;

export default function WordPractice() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const type = searchParams.get("type");
    const { getWords } = useWord();
    const canvasRef = useRef<any>(null);

    const [words, setWords] = useState<Word_Response[]>([]);
    const [currentWordIndex, setCurrentWordIndex] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [brushColor, setBrushColor] = useState("#000000");
    const [brushRadius, setBrushRadius] = useState(3);
    const [eraserRadius, setEraserRadius] = useState(2);
    const [isEraser, setIsEraser] = useState(false);

    // Drawing history for redo functionality
    const [drawingHistory, setDrawingHistory] = useState<string[]>([]);
    const [historyIndex, setHistoryIndex] = useState(-1);

    // Track mouse position for eraser circle
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const canvasContainerRef = useRef<HTMLDivElement>(null);

    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [analysisResult, setAnalysisResult] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showFinalResults, setShowFinalResults] = useState(false);

    useEffect(() => {
        const fetchAndSetWords = async () => {
            if (type) {
                try {
                    const data = await getWords(type);
                    if (Array.isArray(data)) {
                        // Shuffle and select 5 random words
                        const shuffled = [...data].sort(() => 0.5 - Math.random());
                        const selectedWords = shuffled.slice(0, 5);
                        setWords(selectedWords);
                    }
                } catch (error) {
                    console.error("Error fetching words:", error);
                } finally {
                    setIsLoading(false);
                }
            }
        };

        fetchAndSetWords();
    }, [type]);

    // Add useEffect to handle canvas resize
    useEffect(() => {
        const updateCanvasDimensions = () => {
            if (canvasContainerRef.current && canvasRef.current) {
                const container = canvasContainerRef.current;
                const width = container.offsetWidth;
                const height = container.offsetHeight;
                
                // Force canvas redraw with new dimensions
                canvasRef.current.loadSaveData(canvasRef.current.getSaveData(), true);
            }
        };

        // Initial update
        updateCanvasDimensions();

        // Add resize listener
        window.addEventListener('resize', updateCanvasDimensions);

        return () => {
            window.removeEventListener('resize', updateCanvasDimensions);
        };
    }, []);

    const handleSubmit = async () => {
        if (!canvasRef.current || isSubmitting) return;
        setIsSubmitting(true);

        try {
            // Get the canvas image and invert colors
            const originalImageData = canvasRef.current.getDataURL();
            const tempCanvas = document.createElement('canvas');
            const tempCtx = tempCanvas.getContext('2d');
            const img = new Image();
            
            if (!tempCtx) {
                throw new Error('Could not get canvas context');
            }
            
            img.onload = async () => {
                tempCanvas.width = img.width;
                tempCanvas.height = img.height;
                
                // Draw and invert
                tempCtx.drawImage(img, 0, 0);
                const imageData = tempCtx.getImageData(0, 0, tempCanvas.width, tempCanvas.height);
                for (let i = 0; i < imageData.data.length; i += 4) {
                    imageData.data[i] = 255 - imageData.data[i];        // Red
                    imageData.data[i + 1] = 255 - imageData.data[i + 1];// Green
                    imageData.data[i + 2] = 255 - imageData.data[i + 2];// Blue
                }
                tempCtx.putImageData(imageData, 0, 0);
                
                // Convert to base64
                const invertedImageData = tempCanvas.toDataURL();
                
                try {
                    // Analyze handwriting with inverted image
                    const analysis = await analyzeHandwriting(invertedImageData);
                    console.log('OpenAI Analysis:', analysis);

                    // Perform letter-by-letter analysis
                    const letterAnalysis = currentWord.word.split('').map((expectedLetter, index) => {
                        const detectedLetter = analysis.detectedWord[index] || '';
                        return {
                            letter: detectedLetter,
                            isCorrect: detectedLetter.toLowerCase() === expectedLetter.toLowerCase(),
                            confidence: analysis.confidence
                        };
                    });

                    // Calculate overall confidence based on correct letters
                    const correctLetters = letterAnalysis.filter(l => l.isCorrect).length;
                    const overallConfidence = correctLetters / currentWord.word.length;

                    setAnalysisResult({
                        ...analysis,
                        letterAnalysis,
                        confidence: overallConfidence
                    });

                    // Update score if word is correct
                    if (overallConfidence >= 0.8) {
                        setCorrectAnswers(prev => prev + 1);
                    }

                    setShowModal(true);
                } finally {
                    setIsSubmitting(false);
                }
            };
            
            img.src = originalImageData;
        } catch (error) {
            console.error("Error analyzing handwriting:", error);
            toast.error(
                <div className="flex items-center gap-2">
                    <span>
                        Failed to analyze the image. Please try again later.
                    </span>
                </div>,
                {
                    position: "bottom-right",
                    autoClose: 3000,
                }
            );
            setIsSubmitting(false);
        }
    };

    const handleNext = () => {
        setShowModal(false);
        setAnalysisResult(null);
        setShowFinalResults(false);

        if (currentWordIndex < words.length - 1) {
            setCurrentWordIndex(prev => prev + 1);
            canvasRef.current?.clear();
        }
    };

    const handleClear = () => {
        canvasRef.current?.clear();
    };

    const handleUndo = () => {
        if (canvasRef.current) {
            const currentDrawing = canvasRef.current.getSaveData();
            if (historyIndex === -1) {
                // First undo, save current state
                setDrawingHistory([currentDrawing]);
                setHistoryIndex(0);
            }
            canvasRef.current.undo();
        }
    };

    const handleRedo = () => {
        if (canvasRef.current && historyIndex >= 0 && historyIndex < drawingHistory.length - 1) {
            const nextState = drawingHistory[historyIndex + 1];
            canvasRef.current.loadSaveData(nextState, true);
            setHistoryIndex(historyIndex + 1);
        }
    };

    const handleDraw = () => {
        setIsEraser(false);
    };

    const handleErase = () => {
        setIsEraser(true);
    };

    const colors = [
        "#000000", // Black
        "#FF0000", // Red
        "#0000FF", // Blue
        "#008000", // Green
        "#FF69B4", // Pink
        "#FF6B2B", // Orange
    ];

    // Get current radius and color based on tool
    const getCurrentRadius = () => isEraser ? eraserRadius * 2 : brushRadius;
    const getCurrentColor = () => isEraser ? "#FFFFFF" : brushColor;

    // Custom cursor styles for eraser
    const getCanvasStyle = (): CSSProperties => {
        if (isEraser) {
            return {
                cursor: 'none',
                position: 'relative' as const,
                touchAction: 'none'
            };
        }
        return {
            cursor: 'crosshair',
            touchAction: 'none'
        };
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (canvasContainerRef.current) {
            const rect = canvasContainerRef.current.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            setMousePos({ x, y });
        }
    };

    const handleMouseLeave = () => {
        if (isEraser) {
            setMousePos({ x: -100, y: -100 }); // Move circle out of view
        }
    };

    if (isLoading || words.length === 0) {
        return <LoadingComponent />;
    }

    const currentWord = words[currentWordIndex];

    // Update the modal content to show letter-by-letter analysis
    const renderLetterAnalysis = () => {
        if (!analysisResult?.letterAnalysis) return null;
        
        return (
            <div className="mb-4">
                <p className="text-sm font-medium text-gray-600 mb-2">Word Analysis:</p>
                <div className="flex justify-center gap-1">
                    {analysisResult.letterAnalysis.map((analysis: { isCorrect: boolean; letter: string }, index: number) => (
                        <div
                            key={index}
                            className={`p-2 rounded ${
                                analysis.isCorrect 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-red-100 text-red-800'
                            }`}
                        >
                            <span className="font-mono text-lg">
                                {analysis.letter || '_'}
                            </span>
                        </div>
                    ))}
                </div>
                <div className="flex justify-center gap-1 mt-2">
                    {currentWord.word.split('').map((letter, index) => (
                        <div
                            key={index}
                            className="p-2"
                        >
                            <span className="font-mono text-sm text-gray-500">
                                {letter}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="flex flex-col min-h-screen p-2 md:p-8 bg-gradient-to-br from-blue-50 to-purple-50 justify-center items-center mt-6 md:mt-20">
            <div className="w-full max-w-4xl bg-white p-4 md:p-6 rounded-2xl shadow-xl">
                {/* Progress Bar */}
                <div className="mb-3">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300" 
                            style={{ width: `${((currentWordIndex + 1) / words.length) * 100}%` }}
                        ></div>
                    </div>
                    <h1 className={`${open_sans.className} text-md md:text-lg font-bold mt-4 text-center text-gray-800`}>
                        Word {currentWordIndex + 1} of {words.length}
                    </h1>
                </div>

                {/* Word Display */}
                <div className="bg-blue-50 p-6 rounded-xl mb-6">
                    <p className="text-lg md:text-2xl font-bold text-center text-gray-800 select-none">
                        {currentWord.word}
                    </p>
                </div>

                {/* Drawing Canvas */}
                <div className="mt-6 flex flex-col md:flex-row gap-4">
                    {/* Tools Panel */}
                    <div className="flex flex-wrap md:flex-col gap-2 p-3 md:p-4 bg-gray-50 rounded-xl w-full md:w-auto">
                        {/* Color Picker */}
                        <div className="flex-shrink-0 w-auto md:w-full">
                            <p className="text-xs md:text-sm font-medium text-gray-600">Colors</p>
                            <div className="flex md:grid md:grid-cols-2 gap-1 md:gap-2 min-w-[180px]">
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        className={`w-6 h-6 md:w-8 md:h-8 rounded-full border-2 flex-shrink-0 ${
                                            brushColor === color && !isEraser
                                                ? "border-blue-500"
                                                : "border-gray-200"
                                        }`}
                                        style={{ backgroundColor: color }}
                                        onClick={() => {
                                            setBrushColor(color);
                                            setIsEraser(false);
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Tools */}
                        <div className="flex flex-wrap md:flex-col gap-1 md:gap-2">
                            <div className="flex flex-wrap gap-1 md:flex-col">
                                <button
                                    onClick={handleDraw}
                                    className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm ${
                                        !isEraser
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-200 text-gray-700"
                                    }`}
                                >
                                    ✏️ Pen
                                </button>
                                <button
                                    onClick={handleErase}
                                    className={`px-2 md:px-3 py-1.5 md:py-2 rounded-lg text-xs md:text-sm ${
                                        isEraser
                                            ? "bg-blue-500 text-white"
                                            : "bg-gray-200 text-gray-700"
                                    }`}
                                >
                                    🧹 Eraser
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-1 md:flex-col">
                                <button
                                    onClick={handleUndo}
                                    className="px-2 md:px-3 py-1.5 md:py-2 bg-gray-200 text-gray-700 rounded-lg text-xs md:text-sm"
                                >
                                    ↩️ Undo
                                </button>
                                <button
                                    onClick={handleRedo}
                                    className="px-2 md:px-3 py-1.5 md:py-2 bg-gray-200 text-gray-700 rounded-lg text-xs md:text-sm"
                                >
                                    ↪️ Redo
                                </button>
                                <button
                                    onClick={handleClear}
                                    className="px-2 md:px-3 py-1.5 md:py-2 bg-gray-200 text-gray-700 rounded-lg text-xs md:text-sm"
                                >
                                    🗑️ Clear
                                </button>
                            </div>
                        </div>

                        {/* Size Controls */}
                        <div className="flex-shrink-0 w-[120px] md:w-full">
                            {!isEraser ? (
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs text-gray-500">Pen: {brushRadius}</p>
                                    <input
                                        type="range"
                                        min="1"
                                        max="8"
                                        value={brushRadius}
                                        onChange={(e) => setBrushRadius(Number(e.target.value))}
                                        className="w-full h-1 md:h-2"
                                    />
                                </div>
                            ) : (
                                <div className="flex flex-col gap-1">
                                    <p className="text-xs text-gray-500">Eraser: {eraserRadius}</p>
                                    <input
                                        type="range"
                                        min="1"
                                        max="5"
                                        value={eraserRadius}
                                        onChange={(e) => setEraserRadius(Number(e.target.value))}
                                        className="w-full h-1 md:h-2"
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Canvas */}
                    <div 
                        ref={canvasContainerRef}
                        className="w-full aspect-[2/1] md:h-[400px] border-2 border-gray-200 rounded-xl overflow-hidden relative"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                    >
                        <CanvasDraw
                            ref={canvasRef}
                            brushRadius={getCurrentRadius()}
                            brushColor={getCurrentColor()}
                            canvasWidth={canvasContainerRef.current?.offsetWidth || 800}
                            canvasHeight={canvasContainerRef.current?.offsetHeight || 400}
                            className="bg-white w-full h-full"
                            lazyRadius={0}
                            hideGrid={true}
                            style={getCanvasStyle()}
                            immediateLoading={true}
                        />
                        {isEraser && (
                            <div
                                style={{
                                    position: 'absolute',
                                    left: mousePos.x - eraserRadius * 2,
                                    top: mousePos.y - eraserRadius * 2,
                                    width: eraserRadius * 4,
                                    height: eraserRadius * 4,
                                    border: '1px solid #000',
                                    borderRadius: '50%',
                                    pointerEvents: 'none'
                                }}
                            />
                        )}
                    </div>
                </div>

                {/* Navigation Buttons */}
                <div className="flex justify-end mt-4">
                    <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                Analyzing...
                            </>
                        ) : "Submit"}
                    </button>
                </div>
            </div>

            {/* Analysis Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 backdrop-blur-sm z-50">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full">
                        {currentWordIndex === words.length - 1 && showFinalResults ? (
                            <>
                                <div className="text-center">
                                    <h2 className={`text-3xl font-bold mb-4 ${
                                        (correctAnswers / words.length) * 100 >= 70 
                                            ? 'text-green-500' 
                                            : 'text-yellow-500'
                                    }`}>
                                        {(correctAnswers / words.length) * 100 >= 70 
                                            ? "🎉 Excellent Work!" 
                                            : "🌟 Keep Practicing!"}
                                    </h2>
                                    <div className="flex justify-center mb-6">
                                        <div className="relative flex items-center justify-center w-32 h-32">
                                            <svg className="w-full h-full" viewBox="0 0 100 100">
                                                <circle
                                                    className="text-gray-200 stroke-current"
                                                    strokeWidth="10"
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="transparent"
                                                ></circle>
                                                <circle
                                                    className={`${
                                                        (correctAnswers / words.length) * 100 >= 70 
                                                            ? 'text-green-500' 
                                                            : 'text-yellow-500'
                                                    } stroke-current`}
                                                    strokeWidth="10"
                                                    strokeLinecap="round"
                                                    cx="50"
                                                    cy="50"
                                                    r="40"
                                                    fill="transparent"
                                                    strokeDasharray={`${(correctAnswers / words.length) * 251.2} 251.2`}
                                                    transform="rotate(-90 50 50)"
                                                ></circle>
                                            </svg>
                                            <div className="absolute flex flex-col items-center">
                                                <span className="text-3xl font-bold">
                                                    {Math.round((correctAnswers / words.length) * 100)}%
                                                </span>
                                                <span className="text-sm text-gray-500">Score</span>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-xl text-gray-600 mb-6">
                                        You got {correctAnswers} out of {words.length} words correct!
                                    </p>
                                    <button
                                        onClick={() => router.push("/word_difficulty")}
                                        className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all text-lg font-semibold"
                                    >
                                        Finish Practice
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2 className={`text-2xl font-bold text-center ${
                                    analysisResult?.confidence >= 0.8 ? 'text-green-500' : 'text-red-500'
                                } mb-4`}>
                                    {analysisResult?.confidence >= 0.8 ? "✅ Correct!" : "❌ Needs Improvement"}
                                </h2>
                                <div className="mb-4">
                                    <p className="text-center text-gray-600">
                                        Detected: <span className="font-bold">{analysisResult?.detectedWord}</span>
                                    </p>
                                    <p className="text-center text-gray-600">
                                        Accuracy: <span className="font-bold">
                                            {Math.round(analysisResult?.confidence * 100)}%
                                        </span>
                                    </p>
                                </div>
                                {renderLetterAnalysis()}
                                <button
                                    onClick={currentWordIndex === words.length - 1 ? () => setShowFinalResults(true) : handleNext}
                                    className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all mt-4"
                                >
                                    {currentWordIndex === words.length - 1 ? "Show Results" : "Next Word →"}
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
            <ToastContainer/>
        </div>
    );
} 