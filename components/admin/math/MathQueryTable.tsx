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
    <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--sec-bg)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
      <table className="w-full text-left text-sm text-gray-500">
        <thead className="bg-[var(--sec-bg)] text-xs uppercase text-white font-bold">
          <tr>
            <th scope="col" className="px-6 py-4">Question</th>
            <th scope="col" className="px-6 py-4">Answer</th>
            <th scope="col" className="px-6 py-4">Type</th>
            <th scope="col" className="px-6 py-4">Actions</th>
          </tr>
        </thead>
        <tbody>
          {queries.map((query, index) => (
            <tr key={index} className="border-b bg-white hover:bg-gray-50 transform hover:scale-[1.01] transition-all duration-300">
              <td className="px-6 py-4 font-medium">{query.query}</td>
              <td className="px-6 py-4 font-medium">{query.answer}</td>
              <td className="px-6 py-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  query.type === 'easy' ? 'bg-green-100 text-green-600' :
                  query.type === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                  'bg-red-100 text-red-600'
                }`}>
                  {query.type.charAt(0).toUpperCase() + query.type.slice(1)}
                </span>
              </td>
              <td className="px-6 py-4 flex gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onEdit(query)}
                  className="border-2 border-blue-500 text-blue-500 font-bold bg-transparent hover:bg-transparent hover:text-blue-500 transform hover:scale-110 duration-300"
                >
                  <FiEdit className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(query.id)}
                  disabled={loading === query.id}
                  className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-transparent hover:text-red-500 transform hover:scale-110 duration-300"
                >
                  <FaTrash className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
} 