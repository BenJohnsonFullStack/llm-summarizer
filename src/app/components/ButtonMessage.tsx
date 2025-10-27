"use client";

import { useState } from "react";

const ButtonMessage = () => {
  const [result, setResult] = useState<{
    summary?: string;
    wordCount?: number;
    confidence?: number;
    error?: string;
  } | null>(null);

  const [loading, setLoading] = useState<boolean>(false);

  const callBackend = async () => {
    setLoading(true);
    setResult(null);

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: "In the year 2025, TikTok officially replaced “reading the news” as humanity’s main source of information...",
        }),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: "Error calling /api/summarize" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4">
      <button
        onClick={callBackend}
        disabled={loading}
        className="px-6 py-3 bg-[#ff5a00] text-white rounded-lg hover:opacity-80 disabled:opacity-50"
      >
        {loading ? "Summarizing..." : "Summarize Text"}
      </button>

      {result && (
        <div className="mt-4 p-4 bg-gray-100 rounded-lg text-gray-800">
          {result.error ? (
            <p className="text-red-600">{result.error}</p>
          ) : (
            <>
              <p>
                <strong>Summary:</strong> {result.summary}
              </p>
              <p>
                <strong>Word Count:</strong> {result.wordCount}
              </p>
              <p>
                <strong>Confidence:</strong> {result.confidence}/10
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ButtonMessage;
