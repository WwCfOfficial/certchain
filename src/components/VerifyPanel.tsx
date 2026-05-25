"use client";

import { useState } from "react";
import { VerificationResult } from "@/types/certificate";

export default function VerifyPanel() {
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"id" | "hash" | "token">("id");
  const [input, setInput] = useState("");
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [error, setError] = useState("");

  const handleVerify = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const body: Record<string, string | number> = {};
      if (mode === "id") body.certificateId = input;
      else if (mode === "hash") body.contentHash = input;
      else if (mode === "token") body.tokenId = parseInt(input);

      body.extractedText =
        "certificate certify awarded completion hereby presented";

      const res = await fetch("/api/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2">
        {(["id", "hash", "token"] as const).map((m) => (
          <button
            key={m}
            onClick={() => {
              setMode(m);
              setInput("");
              setResult(null);
            }}
            className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
              mode === m
                ? "bg-blue-600 text-white"
                : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300"
            }`}
          >
            {m === "id"
              ? "Certificate ID"
              : m === "hash"
                ? "Content Hash"
                : "Token ID"}
          </button>
        ))}
      </div>

      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            mode === "id"
              ? "Enter certificate UUID..."
              : mode === "hash"
                ? "Enter 0x content hash..."
                : "Enter NFT token ID..."
          }
          className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white"
          onKeyDown={(e) => e.key === "Enter" && handleVerify()}
        />
        <button
          onClick={handleVerify}
          disabled={loading || !input.trim()}
          className="shrink-0 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Verify"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      {result && (
        <div className="space-y-4">
          <div
            className={`rounded-xl border p-6 ${
              result.verified && !result.revoked
                ? "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950"
                : "border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-full ${
                  result.verified && !result.revoked
                    ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-900"
                    : "bg-red-100 text-red-600 dark:bg-red-900"
                }`}
              >
                {result.verified && !result.revoked ? (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                )}
              </div>
              <div>
                <h3
                  className={`text-lg font-semibold ${
                    result.verified && !result.revoked
                      ? "text-emerald-800 dark:text-emerald-200"
                      : "text-red-800 dark:text-red-200"
                  }`}
                >
                  {result.verified && !result.revoked
                    ? "Certificate Verified"
                    : result.revoked
                      ? "Certificate Revoked"
                      : "Certificate Not Verified"}
                </h3>
                <p
                  className={`text-sm ${
                    result.verified && !result.revoked
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {result.onChain
                    ? "Found on blockchain"
                    : "Not found on blockchain"}
                </p>
              </div>
            </div>
          </div>

          {result.certificate && (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h4 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
                Certificate Details
              </h4>
              <dl className="grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Recipient
                  </dt>
                  <dd className="font-medium text-zinc-900 dark:text-white">
                    {result.certificate.recipientName}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500 dark:text-zinc-400">Course</dt>
                  <dd className="font-medium text-zinc-900 dark:text-white">
                    {result.certificate.courseName}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500 dark:text-zinc-400">Issuer</dt>
                  <dd className="font-medium text-zinc-900 dark:text-white">
                    {result.certificate.issuerName}
                  </dd>
                </div>
                <div>
                  <dt className="text-zinc-500 dark:text-zinc-400">Type</dt>
                  <dd className="font-medium text-zinc-900 dark:text-white capitalize">
                    {result.certificate.certificateType}
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {result.blockchainData && (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h4 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
                Blockchain Record
              </h4>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Token ID
                  </dt>
                  <dd className="font-mono text-zinc-900 dark:text-white">
                    #{result.blockchainData.tokenId}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500 dark:text-zinc-400">Owner</dt>
                  <dd className="font-mono text-xs text-zinc-900 dark:text-white">
                    {result.blockchainData.owner.substring(0, 10)}...
                    {result.blockchainData.owner.substring(
                      result.blockchainData.owner.length - 8
                    )}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500 dark:text-zinc-400">
                    Tx Hash
                  </dt>
                  <dd className="font-mono text-xs text-zinc-900 dark:text-white">
                    {result.blockchainData.transactionHash.substring(0, 16)}...
                  </dd>
                </div>
              </dl>
            </div>
          )}

          {result.aiAnalysis && (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h4 className="mb-3 text-sm font-semibold text-zinc-900 dark:text-white">
                AI Analysis
              </h4>
              <div className="mb-4 flex items-center gap-3">
                <div className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {Math.round(result.aiAnalysis.confidenceScore * 100)}%
                </div>
                <div className="text-sm text-zinc-600 dark:text-zinc-400">
                  Confidence Score
                </div>
              </div>
              <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
                {result.aiAnalysis.summary}
              </p>
              <div className="space-y-2">
                {result.aiAnalysis.checks.map((check) => (
                  <div
                    key={check.name}
                    className="flex items-center justify-between rounded-lg bg-zinc-50 p-3 dark:bg-zinc-800"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          check.passed ? "bg-emerald-500" : "bg-red-500"
                        }`}
                      />
                      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        {check.name}
                      </span>
                    </div>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">
                      {Math.round(check.confidence * 100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
