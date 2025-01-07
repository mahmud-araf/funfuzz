"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { MathQuiz_Request } from "@/types/Math_Type";
import useMath from "@/hooks/useMath";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface AddMathQueryProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AddMathQuery({ onSuccess, onCancel }: AddMathQueryProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<MathQuiz_Request>({
    type: "",
    query: "",
    answer: "",
  });

  const { createMath } = useMath();

  const handleSubmit = async () => {
    if (!formData.type || !formData.query || !formData.answer) {
      toast.error(
        <div className="flex items-center gap-2">
          <span>Please fill in all fields</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
      return;
    }

    try {
      setLoading(true);
      await createMath(formData);
      toast.success(
        <div className="flex items-center gap-2">
          <span>Math query added successfully</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (error) {
      toast.error(
        <div className="flex items-center gap-2">
          <span>Failed to add math query</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 p-2 md:p-4 bg-white rounded-lg shadow">
      <div className="transform hover:scale-[1.02] transition-all duration-300">
        <label className="block text-[var(--sec-bg)] font-semibold mb-1">
          Type
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl border-2 border-[var(--button-2)] focus:ring-2 focus:ring-[var(--button-2)] outline-none"
        >
          <option value="">Select Type</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div className="transform hover:scale-[1.02] transition-all duration-300">
        <label className="block text-[var(--sec-bg)] font-semibold mb-1">
          Question
        </label>
        <input
          type="text"
          value={formData.query}
          onChange={(e) => setFormData({ ...formData, query: e.target.value })}
          className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl border-2 border-[var(--button-2)] focus:ring-2 focus:ring-[var(--button-2)] outline-none"
        />
      </div>

      <div className="transform hover:scale-[1.02] transition-all duration-300">
        <label className="block text-[var(--sec-bg)] font-semibold mb-1">
          Answer
        </label>
        <input
          type="text"
          value={formData.answer}
          onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
          className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl border-2 border-[var(--button-2)] focus:ring-2 focus:ring-[var(--button-2)] outline-none"
        />
      </div>

      <div className="flex justify-end gap-2 md:gap-4 pt-4">
        <button
          onClick={onCancel}
          className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-transparent hover:text-red-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="border-2 border-green-500 text-green-500 font-bold bg-transparent hover:bg-transparent hover:text-green-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
        >
          {loading ? "Adding..." : "Add Query"}
        </button>
        <ToastContainer />
      </div>
    </div>
  );
} 