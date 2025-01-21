"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { MathQuiz_Details } from "@/types/Math_Type";
import useMath from "@/hooks/useMath";
import { toast } from "react-toastify";
import { FaTrash } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";

interface MathQueryTableProps {
  queries: MathQuiz_Details[];
  onEdit: (query: MathQuiz_Details) => void;
  onRefresh: () => void;
}

export default function MathQueryTable({ queries, onEdit, onRefresh }: MathQueryTableProps) {
  const [loading, setLoading] = useState<number | null>(null);
  const { deleteMath } = useMath();

  const handleDelete = async (id: number) => {
    try {
      setLoading(id);
      await deleteMath(id);
      toast.success("Math query deleted successfully");
      onRefresh();
    } catch (error) {
      toast.error("Failed to delete math query");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--admin-border)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
      <table className="w-full text-left text-xs md:text-sm text-[var(--admin-text-secondary)]">
        <thead className="bg-[var(--admin-bg-secondary)] text-xs uppercase text-[var(--admin-text-primary)] font-bold">
          <tr>
            <th scope="col" className="px-6 py-4">Question</th>
            <th scope="col" className="px-6 py-4">Answer</th>
            <th scope="col" className="px-6 py-4">Type</th>
            <th scope="col" className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {queries.map((query, index) => (
            <tr key={index} className="border-b border-[var(--admin-border)] bg-[var(--admin-bg-primary)] hover:bg-[var(--admin-bg-secondary)] transform hover:scale-[1.01] transition-all duration-300">
              <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{query.query}</td>
              <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{query.answer}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  query.type === 'easy' ? 'bg-green-200 text-green-700' :
                  query.type === 'medium' ? 'bg-yellow-200 text-yellow-700' :
                  'bg-red-200 text-red-700'
                }`}>
                  {query.type.charAt(0).toUpperCase() + query.type.slice(1)}
                </span>
              </td>
              <td className="px-6 py-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(query)}
                  className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                >
                  <FiEdit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(query.id)}
                  disabled={loading === query.id}
                  className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                >
                  <FaTrash className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
          {
            queries.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-4 font-bold text-center text-sm text-[var(--admin-text-secondary)]">No math query found.</td>
              </tr>
            )
          }
        </tbody>
      </table>
    </div>
  );
}