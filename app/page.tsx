"use client";

import { useState } from "react";
import ImageUploader from "@/components/ImageUploader";
import HealthReport from "@/components/HealthReport";

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch("/api/analyze", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Analysis failed");
      }

      setReport(data.report);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header */}
      <div className="bg-green-700 text-white px-4 py-5 text-center shadow-md">
        <h1 className="text-2xl font-bold">🐄 Pashu Swasthya Monitor</h1>
        <p className="text-green-200 text-sm mt-1">Livestock Health Monitor — AI Veterinary Assistant</p>
      </div>

      <div className="px-4 py-6 max-w-2xl mx-auto">
        {/* Info banner */}
        {!report && !isLoading && (
          <div className="bg-green-100 border border-green-300 rounded-2xl p-4 mb-6 text-center">
            <p className="text-green-800 font-semibold text-sm">
              📸 Apne pashu ki photo kheenchein ya upload karein
            </p>
            <p className="text-green-700 text-xs mt-1">
              AI doctor aapke janwar ki sehat ki jaanch karega — bilkul free
            </p>
          </div>
        )}

        {/* Uploader */}
        {!report && (
          <ImageUploader onAnalyze={handleAnalyze} isLoading={isLoading} />
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 bg-red-50 border border-red-200 rounded-2xl p-4">
            <p className="text-red-700 font-medium text-center">❌ {error}</p>
            <button
              onClick={() => setError(null)}
              className="mt-3 w-full bg-red-600 text-white py-2 rounded-xl text-sm font-medium hover:bg-red-700"
            >
              Dobara Try Karein / Try Again
            </button>
          </div>
        )}

        {/* Report */}
        {report && (
          <>
            <div className="mb-4 text-center">
              <button
                onClick={() => { setReport(null); setError(null); }}
                className="bg-green-600 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-green-700"
              >
                ← Nayi Photo Upload Karein / Analyze Another
              </button>
            </div>
            <HealthReport report={report} />
          </>
        )}
      </div>
    </main>
  );
}