"use client";

import { useState } from "react";
import { analyzeResume } from "@/lib/gemini";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/Button";
import ReactMarkdown from "react-markdown";

export default function DashboardPage() {
  const [file, setFile] = useState<File | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [feedback, setFeedback] = useState("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleAnalysis = async () => {
    if (!file) {
      alert("Please select a file first.");
      return;
    }

    if (file.type !== "text/plain") {
      alert("For now, only .txt files are supported for analysis.");
      return;
    }

    setAnalyzing(true);
    setFeedback("");

    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        const text = e.target?.result as string;
        if (text) {
          const result = await analyzeResume(text);
          setFeedback(result);
        } else {
          setFeedback("Error: Could not read the file.");
        }
        setAnalyzing(false);
      };
      reader.onerror = () => {
        setFeedback("Error: Failed to read the file.");
        setAnalyzing(false);
      };
      reader.readAsText(file);
    } catch (error: any) {
      setFeedback(`Error: ${error.message}`);
      setAnalyzing(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />
      <main className="flex-grow flex flex-col items-center py-12">
        <div className="w-full max-w-4xl p-8 space-y-8">
          <h1 className="text-3xl font-bold text-gray-900 text-center">
            Dashboard
          </h1>
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Upload your resume
            </h2>
            <p className="mt-2 text-gray-600">
              For now, please upload your resume as a plain text (.txt) file.
            </p>
            <div className="mt-4">
              <input
                type="file"
                onChange={handleFileChange}
                accept=".txt"
                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
              />
            </div>
            <div className="mt-4">
              <Button variant="login" onClick={handleAnalysis} disabled={analyzing}>
  {analyzing ? "Analyzing..." : "Get Feedback"}
</Button>

            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-2xl font-bold text-gray-900">
              Feedback
            </h2>
            <div className="mt-4 text-gray-600 prose max-w-none">
              {feedback ? (
                <ReactMarkdown>{feedback}</ReactMarkdown>
              ) : (
                <p>Your feedback will appear here.</p>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
