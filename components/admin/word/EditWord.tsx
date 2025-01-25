"use client";

import { useState } from "react";
import { Word_Request, Word_Response } from "@/types/Word_Type";
import useWord from "@/hooks/useWord";
import { Button } from "../../ui/button";
import { toast } from "react-toastify";

interface EditWordProps {
    word: Word_Response;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function EditWord({ word, onSuccess, onCancel }: EditWordProps) {
    const [formData, setFormData] = useState<Word_Request>({
        word: word.word,
        type: word.type
    });

    const { updateWord } = useWord();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const data = await updateWord(word.id, formData);
        if (data.type == "success") {
            onSuccess();
        }
        else if (data.type == "error") {
            toast.error(data.message, {
                position: "bottom-right",
                autoClose: 3000,
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label htmlFor="word" className="block text-sm font-medium text-[var(--admin-text-primary)] mb-1">
                    Word
                </label>
                <input
                    type="text"
                    id="word"
                    value={formData.word}
                    onChange={(e) => setFormData({ ...formData, word: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border-2 border-[var(--admin-border)] bg-[var(--admin-bg-primary)] text-[var(--admin-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]"
                    required
                />
            </div>

            <div>
                <label htmlFor="type" className="block text-sm font-medium text-[var(--admin-text-primary)] mb-1">
                    Difficulty Level
                </label>
                <select
                    id="type"
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border-2 border-[var(--admin-border)] bg-[var(--admin-bg-primary)] text-[var(--admin-text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--admin-accent)]"
                    required
                >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>
            </div>

            <div className="flex justify-end gap-4">
                <Button
                    type="button"
                    onClick={onCancel}
                    className="px-4 py-2 text-[var(--admin-text-primary)] bg-[var(--admin-bg-secondary)] hover:bg-[var(--admin-border)] rounded-lg transition-colors duration-200"
                >
                    Cancel
                </Button>
                <Button
                    type="submit"
                    className="px-4 py-2 bg-[var(--admin-accent)] text-white rounded-lg hover:bg-[var(--admin-accent-hover)] transition-colors duration-200"
                >
                    Update Word
                </Button>
            </div>
        </form>
    );
} 