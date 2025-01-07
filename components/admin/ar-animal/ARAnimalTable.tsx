"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import { AR_Animal } from "@/types/AR_Type";
import useAR from "@/hooks/useAR";
import { toast } from "react-toastify";
import { FaTrash, FaEye } from "react-icons/fa";
import { FiEdit } from "react-icons/fi";
import { Dialog, DialogContent, DialogTitle } from "../../ui/dialog";
import '@google/model-viewer';

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'model-viewer': any;
        }
    }
}

interface ARAnimalTableProps {
  animals: AR_Animal[];
  onEdit: (animal: AR_Animal) => void;
  onRefresh: () => void;
}

export default function ARAnimalTable({ animals, onEdit, onRefresh }: ARAnimalTableProps) {
  const [loading, setLoading] = useState<number | null>(null);
  const [selectedModel, setSelectedModel] = useState<AR_Animal | null>(null);
  const { deleteAnimalAR } = useAR();

  const handleDelete = async (id: number) => {
    try {
      setLoading(id);
      const response = await deleteAnimalAR(id);
      if (response.type === "success") {
        toast.success(
          <div className="flex items-center gap-2">
            <span>AR animal deleted successfully</span>
          </div>,
          {
            position: "bottom-right",
            autoClose: 3000,
          }
        );
        onRefresh();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(
        <div className="flex items-center gap-2">
          <span>{error instanceof Error ? error.message : "Failed to delete AR animal"}</span>
        </div>,
        {
          position: "bottom-right",
          autoClose: 3000,
        }
      );
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--sec-bg)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="bg-[var(--sec-bg)] text-xs uppercase text-white font-bold">
            <tr>
              <th scope="col" className="px-6 py-4">Name</th>
              <th scope="col" className="px-6 py-4">Model</th>
              <th scope="col" className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {animals.map((animal) => (
              <tr key={animal.id} className="border-b bg-white hover:bg-gray-50 transform hover:scale-[1.01] transition-all duration-300">
                <td className="px-6 py-4 font-medium">{animal.name}</td>
                <td className="px-6 py-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedModel(animal)}
                    className="border-2 border-purple-500 text-purple-500 font-bold bg-transparent hover:bg-transparent hover:text-purple-500 transform hover:scale-110 duration-300"
                  >
                    <FaEye className="h-4 w-4" />
                  </Button>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(animal)}
                    className="border-2 border-blue-500 text-blue-500 font-bold bg-transparent hover:bg-transparent hover:text-blue-500 transform hover:scale-110 duration-300"
                  >
                    <FiEdit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(animal.id)}
                    disabled={loading === animal.id}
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

      <Dialog open={!!selectedModel} onOpenChange={() => setSelectedModel(null)}>
        <DialogContent className="sm:max-w-[600px] h-[600px] p-0 bg-transparent border-none">
          <DialogTitle className="sr-only">
            {selectedModel ? `Preview of ${selectedModel.name}` : 'Model Preview'}
          </DialogTitle>
          {selectedModel && (
            <div className="w-full h-full bg-black/10 backdrop-blur-sm rounded-lg">
              <model-viewer
                src={`${process.env.NEXT_PUBLIC_ENDPOINT}/${selectedModel.modelURL}`}
                alt={selectedModel.name}
                camera-controls
                auto-rotate
                shadow-intensity="1"
                ar
                ar-modes="webxr scene-viewer quick-look"
                style={{ width: '100%', height: '100%' }}
              ></model-viewer>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
} 