"use client";

import { useState, useEffect } from "react";
import { Button } from "../../ui/button";
import { AR_Animal } from "@/types/AR_Type";
import useAR from "@/hooks/useAR";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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
      toast.error("Please enter a name", {
        position: "bottom-right",
        autoClose: 3000,
      });
      return;
    }

    try {
      setLoading(true);
      const response = await updateAnimalAR(animal.id, name, file || undefined);
      if (response.type === "success") {
        toast.success("AR animal updated successfully", {
          position: "bottom-right",
          autoClose: 3000,
        });
        setTimeout(() => {
          onSuccess();
        }, 2000);
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Failed to update AR animal", {
        position: "bottom-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4 p-4 bg-[var(--admin-bg-primary)] rounded-lg shadow transform hover:scale-[1.02] transition-all duration-300">
      <div>
        <label className="block text-[var(--admin-text-primary)] font-semibold mb-2">
          Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none text-[var(--admin-text-secondary)]"
          placeholder="Enter animal name"
        />
      </div>

      <div>
        <label className="block text-[var(--admin-text-primary)] font-semibold mb-2">
          3D Model File (Optional)
        </label>
        <input
          type="file"
          accept=".glb,.gltf"
          onChange={handleFileChange}
          className="w-full px-4 py-3 rounded-lg border-2 border-[var(--admin-border)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[var(--admin-accent)] file:text-[var(--admin-text-primary)] hover:file:bg-[var(--admin-accent-hover)]"
        />
      </div>

      {previewUrl && (
        <div className="w-full h-[300px] rounded-lg overflow-hidden border-2 border-[var(--admin-border)]">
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
      )}

      <div className="flex justify-end gap-4">
        <Button
          onClick={onCancel}
          className="border-2 border-red-500 text-red-500 font-bold bg-transparent hover:bg-red-500 hover:text-[var(--admin-text-primary)] px-4 py-2 rounded-lg transform hover:scale-110 transition-all duration-300"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="border-2 border-[var(--admin-accent)] text-[var(--admin-accent)] font-bold bg-transparent hover:bg-[var(--admin-accent)] hover:text-[var(--admin-text-primary)] px-4 py-2 rounded-lg transform hover:scale-110 transition-all duration-300"
        >
          {loading ? "Updating..." : "Update Animal"}
        </Button>
      </div>
      <ToastContainer />
    </div>
  );
}