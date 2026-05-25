"use client";

import { useState } from "react";
import MintForm from "@/components/MintForm";
import CertificateCard from "@/components/CertificateCard";
import LinkedInActions from "@/components/LinkedInActions";
import { CertificateData } from "@/types/certificate";

export default function MintPage() {
  const [mintedCert, setMintedCert] = useState<CertificateData | null>(null);

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Mint NFT Certificate
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Create a blockchain-backed certificate as an ERC-721 NFT. The
            certificate will be permanently recorded on the blockchain.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <MintForm onMinted={setMintedCert} />
            </div>
          </div>

          <div className="lg:col-span-2">
            {mintedCert ? (
              <div className="space-y-4">
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950">
                  <h3 className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
                    Certificate Minted Successfully
                  </h3>
                  <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                    Token ID: #{mintedCert.tokenId} | Hash:{" "}
                    {mintedCert.contentHash?.substring(0, 16)}...
                  </p>
                </div>
                <CertificateCard
                  certificate={mintedCert}
                  showActions={false}
                />
                <LinkedInActions certificate={mintedCert} />
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-8 text-center dark:border-zinc-700 dark:bg-zinc-900">
                <svg
                  className="mx-auto mb-3 h-12 w-12 text-zinc-300 dark:text-zinc-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">
                  Fill in the form to mint your NFT certificate. Preview will
                  appear here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
