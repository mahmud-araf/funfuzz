"use client";

import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AR_Animal } from "@/types/AR_Type";
import useAR from "@/hooks/useAR";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import '@google/model-viewer';

declare global {
    namespace JSX {
        interface IntrinsicElements {
            'model-viewer': any;
        }
    }
}

interface EditARAnimalProps {
  animal: AR_Animal;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function EditARAnimal({ animal, onSuccess, onCancel }: EditARAnimalProps) {
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState(animal.name);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const { updateAnimalAR } = useAR();

  useEffect(() => {
    // Set initial preview URL from existing model
    setPreviewUrl(`${process.env.NEXT_PUBLIC_ENDPOINT}/${animal.modelURL}`);
  }, [animal]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      const url = URL.createObjectURL(selectedFile);
      setPreviewUrl(url);
    }
  };

  useEffect(() => {
    return () => {
      // Cleanup preview URL when component unmounts
      if (previewUrl && !previewUrl.includes(process.env.NEXT_PUBLIC_ENDPOINT || '')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const handleSubmit = async () => {
    if (!name) {
      toast.error(
        <div className="flex items-center gap-2">
          <span>Please enter a name</span>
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
      const response = await updateAnimalAR(animal.id, name, file || undefined);
      if (response.type === "success") {
        toast.success(
          <div className="flex items-center gap-2">
            <span>AR animal updated successfully</span>
          </div>,
          {
            position: "bottom-right",
            autoClose: 3000,
          }
        );
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(
        <div className="flex items-center gap-2">
          <span>{error instanceof Error ? error.message : "Failed to update AR animal"}</span>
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
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl border-2 border-[var(--button-2)] focus:ring-2 focus:ring-[var(--button-2)] outline-none"
          placeholder="Enter animal name"
        />
      </div>

      <div className="transform hover:scale-[1.02] transition-all duration-300">
        <label className="block text-[var(--sec-bg)] font-semibold mb-1">
          3D Model File (Optional)
        </label>
        <input
          type="file"
          accept=".glb,.gltf"
          onChange={handleFileChange}
          className="w-full px-3 md:px-4 py-2 md:py-3 rounded-xl border-2 border-[var(--button-2)] focus:ring-2 focus:ring-[var(--button-2)] outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--button-2)] file:text-white hover:file:bg-[var(--button-1)]"
        />
      </div>

      {previewUrl && (
        <div className="w-full h-[300px] rounded-xl overflow-hidden border-2 border-[var(--button-2)]">
          <div className="w-full h-full bg-black/10 backdrop-blur-sm">
            <model-viewer
              src={previewUrl}
              alt="3D model preview"
              camera-controls
              auto-rotate
              shadow-intensity="1"
              ar
              ar-modes="webxr scene-viewer quick-look"
              style={{ width: '100%', height: '100%' }}
            ></model-viewer>
          </div>
        </div>
      )}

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
          className="border-2 border-orange-500 text-orange-500 font-bold bg-transparent hover:bg-transparent hover:text-orange-500 text-sm md:text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
        >
          {loading ? "Updating..." : "Update Animal"}
        </button>
      </div>
      <ToastContainer />
    </div>
  );
} 