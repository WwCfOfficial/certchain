"use client";

import { useState } from "react";
import { AIDetectionResult } from "@/types/certificate";

export default function DetectionPanel() {
  const [loading, setLoading] = useState(false);
  const [text, setText] = useState("");
  const [metadata, setMetadata] = useState({
    software: "",
    resolution: "",
    fontCount: "",
    textLayerCount: "",
    hasEmbeddedFonts: "true",
    hasAlphaChannel: "false",
    compressionArtifacts: "low",
  });
  const [result, setResult] = useState<AIDetectionResult | null>(null);
  const [error, setError] = useState("");

  const handleAnalyze = async () => {
    if (!text.trim() && !metadata.software) {
      setError("Please provide certificate text or metadata for analysis");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const filteredMetadata: Record<string, string> = {};
      for (const [key, value] of Object.entries(metadata)) {
        if (value) filteredMetadata[key] = value;
      }

      const res = await fetch("/api/detect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, metadata: filteredMetadata }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white";

  return (
    <div className="space-y-6">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
          Certificate Text (paste OCR extracted text)
        </label>
        <textarea
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          className={inputClass}
          placeholder="Paste the text content of the certificate here. This can be OCR-extracted text or manually typed text from the certificate document..."
        />
      </div>

      <div>
        <h4 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
          Document Metadata (optional)
        </h4>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs text-zinc-500 dark:text-zinc-400">
              Creation Software
            </label>
            <input
              type="text"
              value={metadata.software}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, software: e.target.value }))
              }
              className={inputClass}
              placeholder="e.g., Adobe Photoshop, Microsoft Word"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-500 dark:text-zinc-400">
              Resolution (DPI)
            </label>
            <input
              type="text"
              value={metadata.resolution}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, resolution: e.target.value }))
              }
              className={inputClass}
              placeholder="e.g., 300"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-500 dark:text-zinc-400">
              Font Count
            </label>
            <input
              type="text"
              value={metadata.fontCount}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, fontCount: e.target.value }))
              }
              className={inputClass}
              placeholder="Number of fonts detected"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-500 dark:text-zinc-400">
              Text Layer Count
            </label>
            <input
              type="text"
              value={metadata.textLayerCount}
              onChange={(e) =>
                setMetadata((m) => ({ ...m, textLayerCount: e.target.value }))
              }
              className={inputClass}
              placeholder="Number of text layers"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs text-zinc-500 dark:text-zinc-400">
              Compression Artifacts
            </label>
            <select
              value={metadata.compressionArtifacts}
              onChange={(e) =>
                setMetadata((m) => ({
                  ...m,
                  compressionArtifacts: e.target.value,
                }))
              }
              className={inputClass}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex items-end gap-4">
            <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={metadata.hasEmbeddedFonts === "true"}
                onChange={(e) =>
                  setMetadata((m) => ({
                    ...m,
                    hasEmbeddedFonts: e.target.checked ? "true" : "false",
                  }))
                }
                className="rounded border-zinc-300"
              />
              Embedded Fonts
            </label>
            <label className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300">
              <input
                type="checkbox"
                checked={metadata.hasAlphaChannel === "true"}
                onChange={(e) =>
                  setMetadata((m) => ({
                    ...m,
                    hasAlphaChannel: e.target.checked ? "true" : "false",
                  }))
                }
                className="rounded border-zinc-300"
              />
              Alpha Channel
            </label>
          </div>
        </div>
      </div>

      <button
        onClick={handleAnalyze}
        disabled={loading}
        className="w-full rounded-lg bg-purple-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-700 disabled:opacity-50"
      >
        {loading ? "Analyzing..." : "Run AI Detection"}
      </button>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div
            className={`rounded-xl border p-6 ${
              result.isAuthentic
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                : "border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950"
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    result.isAuthentic
                      ? "text-emerald-800 dark:text-emerald-200"
                      : "text-amber-800 dark:text-amber-200"
                  }`}
                >
                  {result.isAuthentic
                    ? "Likely Authentic"
                    : "Potentially Fraudulent"}
                </h3>
                <p
                  className={`text-sm ${
                    result.isAuthentic
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-amber-600 dark:text-amber-400"
                  }`}
                >
                  {result.summary}
                </p>
              </div>
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold ${
                  result.isAuthentic
                    ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-300"
                    : "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300"
                }`}
              >
                {Math.round(result.confidenceScore * 100)}%
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <h4 className="mb-4 text-sm font-semibold text-zinc-900 dark:text-white">
              Detection Checks
            </h4>
            <div className="space-y-3">
              {result.checks.map((check) => (
                <div
                  key={check.name}
                  className="rounded-lg border border-zinc-100 p-4 dark:border-zinc-800"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className={`flex h-5 w-5 items-center justify-center rounded-full text-white text-xs ${
                          check.passed ? "bg-emerald-500" : "bg-red-500"
                        }`}
                      >
                        {check.passed ? "\u2713" : "\u2717"}
                      </span>
                      <span className="text-sm font-medium text-zinc-900 dark:text-white">
                        {check.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-24 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                        <div
                          className={`h-full rounded-full transition-all ${
                            check.confidence >= 0.7
                              ? "bg-emerald-500"
                              : check.confidence >= 0.4
                                ? "bg-amber-500"
                                : "bg-red-500"
                          }`}
                          style={{
                            width: `${check.confidence * 100}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500">
                        {Math.round(check.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {check.details}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
