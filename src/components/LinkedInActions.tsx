"use client";

import { useState } from "react";
import { CertificateData } from "@/types/certificate";

interface LinkedInActionsProps {
  certificate: CertificateData;
}

export default function LinkedInActions({ certificate }: LinkedInActionsProps) {
  const [loading, setLoading] = useState(false);

  const handleAction = async (action: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/linkedin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          certificateId: certificate.id,
          action,
        }),
      });

      const data = await res.json();

      if (data.url) {
        window.open(data.url, "_blank", "noopener,noreferrer");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900">
      <h4 className="mb-1 text-sm font-semibold text-zinc-900 dark:text-white">
        Share on LinkedIn
      </h4>
      <p className="mb-4 text-xs text-zinc-500 dark:text-zinc-400">
        Add this certificate to your LinkedIn profile as a credential or share
        it as a post.
      </p>

      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          onClick={() => handleAction("add-credential")}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg bg-[#0077B5] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#006097] disabled:opacity-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
          Add to Profile
        </button>
        <button
          onClick={() => handleAction("share-post")}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#0077B5] px-4 py-2.5 text-sm font-medium text-[#0077B5] transition-colors hover:bg-[#0077B5]/5 disabled:opacity-50 dark:border-[#0077B5] dark:text-[#5BA4D9]"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share as Post
        </button>
      </div>
    </div>
  );
}
