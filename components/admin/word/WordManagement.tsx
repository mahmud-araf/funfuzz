"use client";

import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { Word_Response } from "@/types/Word_Type";
import useWord from "@/hooks/useWord";
import WordTable from "./WordTable";
import AddWord from "./AddWord";
import EditWord from "./EditWord";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FaPlus } from "react-icons/fa";
import { sriracha } from "@/lib/font";
import { FiSearch } from "react-icons/fi";

export default function WordManagement() {
    const [words, setWords] = useState<Word_Response[]>([]);
    const [filteredWords, setFilteredWords] = useState<Word_Response[]>([]);
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [editWord, setEditWord] = useState<Word_Response | null>(null);
    const [selectedType, setSelectedType] = useState<string>("all");
    const [searchQuery, setSearchQuery] = useState("");

    const { getWords } = useWord();

    const fetchWords = async () => {
        try {
            setLoading(true);
            const data = await getWords(selectedType);
            if (Array.isArray(data)) {
                setWords(data);
                setFilteredWords(data);
            } else {
                setWords([]);
                setFilteredWords([]);
                toast.info(data.message);
            }
        } catch (error) {
            toast.error("Failed to fetch words");
            setWords([]);
            setFilteredWords([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWords();
    }, [selectedType]);

    useEffect(() => {
        const filtered = words.filter((word) =>
            word.word.toLowerCase().includes(searchQuery.toLowerCase())
        );
        setFilteredWords(filtered);
    }, [searchQuery, words]);

    const handleAddSuccess = () => {
        setShowAddForm(false);
        fetchWords();
        toast.success("Word added successfully!");
    };

    const handleEditSuccess = () => {
        setEditWord(null);
        fetchWords();
        toast.success("Word updated successfully!");
    };

    return (
        <div className="w-full mt-20 min-h-screen flex flex-col p-1 md:p-5 bg-[var(--admin-bg-secondary)] rounded-lg shadow-lg">
            <div className="bg-[var(--admin-bg-primary)] p-4 md:p-8 rounded-2xl shadow-xl transform hover:scale-[1.01] transition-all duration-300">
                <h2 className={`${sriracha.className} text-xl md:text-3xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)] border-b-2 border-[var(--admin-border)] pb-2`}>
                    Word Practice Management
                </h2>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 md:gap-4 mb-4 md:mb-8">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 md:gap-4 w-full sm:w-auto">
                        <div className="relative w-full sm:w-[300px] transform hover:scale-[1.02] transition-all duration-300">
                            <input
                                type="text"
                                placeholder="Search words..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-3 md:px-4 py-2 md:py-3 pl-8 md:pl-10 text-sm md:text-base rounded-xl border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
                            />
                            <FiSearch className="absolute left-2 md:left-3 top-1/2 -translate-y-1/2 text-[var(--admin-text-secondary)] h-4 w-4 md:h-5 md:w-5" />
                        </div>
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="w-full sm:w-auto px-3 md:px-4 py-2 md:py-3 text-sm md:text-base rounded-xl text-[var(--admin-text-primary)] font-semibold bg-[var(--admin-bg-secondary)] border-2 border-[var(--admin-border)] hover:bg-[var(--admin-bg-primary)] transition-all duration-300"
                        >
                            <option value="all">All</option>
                            <option value="easy">Easy</option>
                            <option value="medium">Medium</option>
                            <option value="hard">Hard</option>
                        </select>
                    </div>
                    <Button
                        onClick={() => setShowAddForm(true)}
                        className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
                    >
                        <FaPlus className="mr-2 h-4 w-4" />
                        Add New Word
                    </Button>
                </div>

                {showAddForm && (
                    <div className="bg-[var(--admin-bg-secondary)] rounded-xl p-3 md:p-6 mb-4 md:mb-8 transform hover:scale-[1.01] transition-all duration-300">
                        <h3 className={`${sriracha.className} text-lg md:text-xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)]`}>Add New Word</h3>
                        <AddWord
                            onSuccess={handleAddSuccess}
                            onCancel={() => setShowAddForm(false)}
                        />
                    </div>
                )}

                {editWord && (
                    <div className="bg-[var(--admin-bg-secondary)] rounded-xl p-3 md:p-6 mb-4 md:mb-8 transform hover:scale-[1.01] transition-all duration-300">
                        <h3 className={`${sriracha.className} text-lg md:text-xl font-bold mb-4 md:mb-6 text-[var(--admin-text-primary)]`}>Edit Word</h3>
                        <EditWord
                            word={editWord}
                            onSuccess={handleEditSuccess}
                            onCancel={() => setEditWord(null)}
                        />
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-8">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--admin-accent)] mx-auto"></div>
                        <p className="mt-4 text-[var(--admin-text-secondary)]">Loading words...</p>
                    </div>
                ) : (
                    <WordTable
                        words={filteredWords}
                        onEdit={setEditWord}
                        onRefresh={fetchWords}
                    />
                )}
            </div>
            <ToastContainer />
        </div>
    );
} 