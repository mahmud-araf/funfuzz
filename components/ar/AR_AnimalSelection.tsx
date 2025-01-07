"use client";
import AR_Context from "@/contexts/AR_Context";
import useAR from "@/hooks/useAR";
import { sriracha } from "@/lib/font";
import { AR_Animal } from "@/types/AR_Type";
import { useContext, useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export default function AR_AnimalSelection() {
    const context = useContext(AR_Context);
    const containerRef = useRef<HTMLDivElement>(null);
    const [searchTerm, setSearchTerm] = useState("");

    if(!context) {
        throw new Error("AR_Context must be used within an AR_ContextProvider");
    }

    const { setAR_Animal } = context;
    const [ar_animals, setAR_Animals] = useState<AR_Animal[]>([]);
    const [selectedAnimal, setSelectedAnimal] = useState<string>("");
    const { getArAnimals } = useAR();

    useEffect(() => {
        const fetchData = async () => {
            const data = await getArAnimals();
            setAR_Animals(data);
            if (data.length > 0) {
                setSelectedAnimal(data[0].name);
                setAR_Animal(data[0]);
            }
        };
        fetchData();
    }, []);

    const filteredAnimals = ar_animals.filter(animal => 
        animal.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    useEffect(() => {
        if (filteredAnimals.length > 0) {
            setSelectedAnimal(filteredAnimals[0].name);
            setAR_Animal(filteredAnimals[0]);
        }
    }, [searchTerm]);

    const handleScroll = () => {
        if (containerRef.current) {
            const scrollPosition = containerRef.current.scrollLeft;
            const itemWidth = containerRef.current.offsetWidth;
            const index = Math.round(scrollPosition / itemWidth);
            const selectedAnimal = filteredAnimals[index];
            if (selectedAnimal) {
                setSelectedAnimal(selectedAnimal.name);
                setAR_Animal(selectedAnimal);
            }
        }
    };

    const scroll = (direction: 'left' | 'right') => {
        if (containerRef.current) {
            const scrollAmount = containerRef.current.offsetWidth;
            containerRef.current.scrollLeft += direction === 'left' ? -scrollAmount : scrollAmount;
        }
    };

    return (
        <div className="flex flex-col items-center w-full max-w-4xl mx-auto p-4">
            {/* Search Bar */}
            <div className="relative w-full max-w-md mb-8">
                <Search className="absolute left-3 top-1/2 text-sm transform -translate-y-1/2 text-gray-400 w-4 h-4 md:w-5 md:h-5" />
                <input
                    type="text"
                    placeholder="Search animals..."
                    className="w-full pl-10 text-sm pr-4 py-2 border-2 border-[var(--sec-bg)] rounded-lg focus:outline-none focus:border-[var(--sec-bg)] md:text-md"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Animal Selection Carousel */}
            <div className="relative w-full h-[80px] md:h-[100px] flex items-center">
                <Button 
                    variant="outline"
                    className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 z-10 bg-[var(--sec-bg)] hover:bg-white text-white hover:text- h-8 w-8 md:h-10 md:w-10 p-1 md:p-2"
                    onClick={() => scroll('left')}
                >
                    <ChevronLeft className="h-4 w-4 md:h-6 md:w-6" />
                </Button>

                <div
                    ref={containerRef}
                    className="flex overflow-x-auto overflow-y-hidden w-full h-full scrollbar-hide snap-x snap-mandatory"
                    onScroll={handleScroll}
                    style={{
                        scrollBehavior: 'smooth',
                        WebkitOverflowScrolling: 'touch'
                    }}
                >
                    {filteredAnimals.map((animal) => (
                        <div
                            key={animal.id}
                            className="flex-shrink-0 flex items-center justify-center w-full snap-center"
                        >
                            <div
                                className={cn(
                                    "w-[150px] md:w-[200px] py-2 md:py-3 px-3 md:px-4 rounded-xl shadow-xl transition-all duration-200",
                                    selectedAnimal === animal.name 
                                        ? "bg-[var(--sec-bg)] text-white scale-105" 
                                        : "bg-white text-[var(--sec-bg)]"
                                )}
                            >
                                <h3 className={`${sriracha.className} text-lg md:text-xl font-bold text-center truncate`}>
                                    {animal.name}
                                </h3>
                            </div>
                        </div>
                    ))}
                </div>

                <Button 
                    variant="outline"
                    className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 z-10 bg-[var(--sec-bg)] hover:bg-white text-white hover:text-[var(--sec-bg)] h-8 w-8 md:h-10 md:w-10 p-1 md:p-2"
                    onClick={() => scroll('right')}
                >
                    <ChevronRight className="h-4 w-4 md:h-6 md:w-6" />
                </Button>
            </div>
        </div>
    );
}
