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

interface ModelViewerJSX {
    src?: string;
    alt?: string;
    'camera-controls'?: boolean;
    'shadow-intensity'?: string;
    ar?: boolean;
    'auto-rotate'?: boolean;
    'ar-modes'?: string;
    style?: React.CSSProperties;
}

declare global {
    namespace JSX {
        interface IntrinsicElements {
            // @ts-ignore - Ignore the type conflict for model-viewer
            'model-viewer': ModelViewerJSX;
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
        toast.success("AR animal deleted successfully", {
          position: "bottom-right",
          autoClose: 3000,
        });
        onRefresh();
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to delete AR animal", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(null);
    }
  };

  return (
    <>
      <div className="w-full overflow-x-auto rounded-xl border-2 border-[var(--admin-border)] shadow-md transform hover:scale-[1.01] transition-all duration-300">
        <table className="w-full text-left text-xs md:text-sm text-[var(--admin-text-secondary)]">
          <thead className="bg-[var(--admin-bg-secondary)] text-xs uppercase text-[var(--admin-text-primary)] font-bold">
            <tr>
              <th scope="col" className="px-6 py-4">Name</th>
              <th scope="col" className="px-6 py-4">Model</th>
              <th scope="col" className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {animals.map((animal) => (
              <tr
                key={animal.id}
                className="border-b border-[var(--admin-border)] bg-[var(--admin-bg-primary)] hover:bg-[var(--admin-bg-secondary)] transform hover:scale-[1.01] transition-all duration-300"
              >
                <td className="px-6 py-4 font-medium text-[var(--admin-text-primary)]">{animal.name}</td>
                <td className="px-6 py-4">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSelectedModel(animal)}
                    className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                  >
                    <FaEye className="h-4 w-4" />
                  </Button>
                </td>
                <td className="px-6 py-4 flex gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(animal)}
                    className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                  >
                    <FiEdit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(animal.id)}
                    disabled={loading === animal.id}
                    className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-[var(--admin-text-primary)] transform hover:scale-110 duration-300"
                  >
                    <FaTrash className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
            {
              animals.length === 0 && (
                <tr>
                  <td colSpan={3} className="px-6 py-4 font-bold text-center text-sm text-[var(--admin-text-secondary)]">No AR animal found.</td>
                </tr>
              )
            }
          </tbody>
        </table>
      </div>

      <Dialog open={!!selectedModel} onOpenChange={() => setSelectedModel(null)}>
        <DialogContent className="sm:max-w-[600px] h-[600px] p-0 bg-[var(--admin-bg-secondary)] border-[var(--admin-border)] rounded-lg shadow-lg">
          <DialogTitle className="sr-only">
            {selectedModel ? `3D Model View - ${selectedModel.name}` : '3D Model View'}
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
                style={{ width: "100%", height: "100%" }}
              ></model-viewer>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}