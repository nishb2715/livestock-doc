"use client";

import { useState, useRef, DragEvent } from "react";

interface ImageUploaderProps {
  onAnalyze: (file: File) => void;
  isLoading: boolean;
}

export default function ImageUploader({ onAnalyze, isLoading }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file");
      return;
    }
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleSubmit = () => {
    if (selectedFile) onAnalyze(selectedFile);
  };

  return (
    <div className="w-full max-w-xl mx-auto">
      {/* Upload Area */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onClick={() => !preview && fileInputRef.current?.click()}
        className={`
          relative border-2 border-dashed rounded-2xl transition-all duration-200 cursor-pointer
          ${isDragging ? "border-green-500 bg-green-50" : "border-gray-300 bg-gray-50 hover:border-green-400 hover:bg-green-50/50"}
          ${preview ? "cursor-default" : ""}
        `}
      >
        {preview ? (
          <div className="relative">
            <img
              src={preview}
              alt="Animal preview"
              className="w-full rounded-2xl object-cover max-h-72"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPreview(null);
                setSelectedFile(null);
              }}
              className="absolute top-3 right-3 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-lg hover:bg-red-600 shadow-md"
            >
              ×
            </button>
          </div>
        ) : (
          <div className="py-12 px-6 text-center">
            <div className="text-5xl mb-3">🐄</div>
            <p className="text-gray-700 font-semibold text-lg mb-1">
              Pashu ki photo upload karein
            </p>
            <p className="text-gray-500 text-sm mb-4">
              Gaay, Bhains, Bakri, Bhed, Murgi — koi bhi
            </p>
            <p className="text-gray-400 text-xs">
              Tap to select • Drag & drop • JPG, PNG, WEBP • Max 10MB
            </p>
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
        }}
      />

      {/* Animal icons row */}
      {!preview && (
        <div className="flex justify-center gap-4 mt-4 text-2xl opacity-60">
          <span title="Cow">🐄</span>
          <span title="Buffalo">🐃</span>
          <span title="Goat">🐐</span>
          <span title="Sheep">🐑</span>
          <span title="Hen">🐔</span>
        </div>
      )}

      {/* Analyze Button */}
      {selectedFile && (
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className={`
            w-full mt-4 py-4 px-6 rounded-2xl font-bold text-lg text-white transition-all
            ${isLoading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700 active:scale-98 shadow-lg hover:shadow-xl"
            }
          `}
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-3">
              <span className="inline-block w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Jaanch ho rahi hai... (2-3 min)
            </span>
          ) : (
            "🔍 Pashu ki Jaanch Karein"
          )}
        </button>
      )}

      {isLoading && (
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-blue-700 text-sm text-center font-medium">
            🤖 AI Doctor Analysis in progress...
          </p>
          <div className="mt-2 text-xs text-blue-600 text-center space-y-1">
            <p>Step 1: Gemini Vision — Image scan kar raha hai</p>
            <p>Step 2: Groq AI — Treatment research kar raha hai</p>
            <p>Step 3: Report taiyaar ho rahi hai</p>
          </div>
        </div>
      )}
    </div>
  );
}