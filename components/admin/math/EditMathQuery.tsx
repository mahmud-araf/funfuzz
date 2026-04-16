"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { MathQuiz_Request, MathQuiz_Details } from "@/types/Math_Type";
import useMath from "@/hooks/useMath";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface EditMathQueryProps {
  query: MathQuiz_Details;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function EditMathQuery({ query, onSuccess, onCancel }: EditMathQueryProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<MathQuiz_Request>({
    type: query.type,
    query: query.query,
    answer: query.answer,
  });

  const { updateMath } = useMath();

  const handleSubmit = async () => {
    if (!formData.type || !formData.query || !formData.answer) {
      toast.error("Please fill in all fields", {
        position: "bottom-right",
        autoClose: 3000,
      });
      return;
    }

      setLoading(true);
      const data = await updateMath(query.id, formData);
      if (data.type == "success") {
        toast.success("Math query updated successfully", {
          position: "bottom-right",
          autoClose: 3000,
        });
      setTimeout(() => {
        onSuccess();
        }, 2000);
      }
      else if (data.type == "error") {
        toast.error(data.message, {
          position: "bottom-right",
          autoClose: 3000,
        });
      }
    setLoading(false);
  };

  return (
    <div className="space-y-4 p-4 bg-[var(--admin-bg-secondary)] rounded-lg shadow transform hover:scale-[1.02] transition-all duration-300">
      <div>
        <label className="block text-[var(--admin-text-primary)] font-semibold mb-2">
          Type
        </label>
        <select
          value={formData.type}
          onChange={(e) => setFormData({ ...formData, type: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none text-[var(--admin-text-secondary)]"
        >
          <option value="">Select Type</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <div>
        <label className="block text-[var(--admin-text-primary)] font-semibold mb-2">
          Question
        </label>
        <input
          type="text"
          value={formData.query}
          onChange={(e) => setFormData({ ...formData, query: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none text-[var(--admin-text-secondary)]"
        />
      </div>

      <div>
        <label className="block text-[var(--admin-text-primary)] font-semibold mb-2">
          Answer
        </label>
        <input
          type="text"
          value={formData.answer}
          onChange={(e) => setFormData({ ...formData, answer: e.target.value })}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none text-[var(--admin-text-secondary)]"
        />
      </div>

      <div className="flex justify-end gap-4">
        <Button
          onClick={onCancel}
          className="border-2 border-red-500 text-red-500 bg-transparent hover:bg-red-500 hover:text-[var(--admin-text-primary)] px-4 py-2 rounded-lg font-bold transform hover:scale-110 transition-all duration-300"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] px-4 py-2 rounded-lg font-bold transform hover:scale-110 transition-all duration-300"
        >
          {loading ? "Updating..." : "Update Query"}
        </Button>
      </div>
      <ToastContainer />
    </div>
  );
}