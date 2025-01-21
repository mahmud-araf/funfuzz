"use client";

import { useState } from "react";
import { Word_Response } from "@/types/Word_Type";
import { FaTrash } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { toast } from "react-toastify";
import useWord from "@/hooks/useWord";
import { Button } from "../../ui/button";

interface WordTableProps {
    words: Word_Response[];
    onEdit: (word: Word_Response) => void;
    onRefresh: () => void;
}

export default function WordTable({ words, onEdit, onRefresh }: WordTableProps) {
    const [loading, setLoading] = useState<number | null>(null);
    const { deleteWord } = useWord();

    const handleDelete = async (id: number) => {
        try {
            setLoading(id);
            await deleteWord(id);
            toast.success("Word deleted successfully!");
            onRefresh();
        } catch (error) {
            toast.error("Failed to delete word");
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--admin-border)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
            <table className="w-full text-left text-xs md:text-sm text-[var(--admin-text-secondary)]">
                <thead className="bg-[var(--admin-bg-secondary)] text-xs uppercase text-[var(--admin-text-primary)] font-bold">
                    <tr>
                        <th scope="col" className="px-6 py-4">Word</th>
                        <th scope="col" className="px-6 py-4">Type</th>
                        <th scope="col" className="px-6 py-4">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {words.map((word) => (
                        <tr 
                            key={word.id}
                            className="border-b border-[var(--admin-border)] bg-[var(--admin-bg-primary)] hover:bg-[var(--admin-bg-secondary)] transform hover:scale-[1.01] transition-all duration-300"
                        >
                            <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{word.word}</td>
                            <td className="px-6 py-4">
                                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                    word.type === 'easy' ? 'bg-green-200 text-green-700' :
                                    word.type === 'medium' ? 'bg-yellow-200 text-yellow-700' :
                                    'bg-red-200 text-red-700'
                                }`}>
                                    {word.type.charAt(0).toUpperCase() + word.type.slice(1)}
                                </span>
                            </td>
                            <td className="px-6 py-4 flex gap-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => onEdit(word)}
                                    className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                                >
                                    <FiEdit className="h-4 w-4" />
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => handleDelete(word.id)}
                                    disabled={loading === word.id}
                                    className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                                >
                                    <FaTrash className="h-4 w-4" />
                                </Button>
                            </td>
                        </tr>
                    ))}
                    {
                      words.length === 0 && (
                        <tr>
                          <td colSpan={3} className="px-6 py-4 font-bold text-center text-sm text-[var(--admin-text-secondary)]">No word found.</td>
                        </tr>
                      )
                    }
                </tbody>
            </table>
        </div>
    );
} 