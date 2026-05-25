"use client";

import { CertificateData } from "@/types/certificate";
import Link from "next/link";

interface CertificateCardProps {
  certificate: CertificateData;
  showActions?: boolean;
}

const TYPE_STYLES: Record<string, string> = {
  university: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800",
  event: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300 dark:border-purple-800",
  workshop: "bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300 dark:border-green-800",
  competition: "bg-red-50 text-red-700 border-red-200 dark:bg-red-950 dark:text-red-300 dark:border-red-800",
};

export default function CertificateCard({
  certificate,
  showActions = true,
}: CertificateCardProps) {
  const typeStyle =
    TYPE_STYLES[certificate.certificateType] || TYPE_STYLES.university;

  return (
    <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
      {certificate.imageUri && (
        <div className="aspect-[16/11] overflow-hidden bg-zinc-50 dark:bg-zinc-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={certificate.imageUri}
            alt={`${certificate.courseName} certificate`}
            className="h-full w-full object-contain p-4"
          />
        </div>
      )}

      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
            {certificate.courseName}
          </h3>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-medium ${typeStyle}`}
          >
            {certificate.certificateType}
          </span>
        </div>

        <div className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          <p>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Recipient:</span>{" "}
            {certificate.recipientName}
          </p>
          <p>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Issuer:</span>{" "}
            {certificate.issuerName}
          </p>
          <p>
            <span className="font-medium text-zinc-700 dark:text-zinc-300">Date:</span>{" "}
            {certificate.issueDate}
          </p>
        </div>

        {certificate.skills && certificate.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {certificate.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
              >
                {skill}
              </span>
            ))}
          </div>
        )}

        {certificate.tokenId !== undefined && (
          <div className="mt-3 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              NFT #{certificate.tokenId}
            </span>
            {certificate.revoked && (
              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950 dark:text-red-300">
                Revoked
              </span>
            )}
          </div>
        )}

        {showActions && (
          <div className="mt-4 flex gap-2">
            <Link
              href={`/verify?id=${certificate.id}`}
              className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
            >
              Verify
            </Link>
            <button
              onClick={() => {
                window.open(
                  `/api/linkedin?certificateId=${certificate.id}`,
                  "_blank"
                );
              }}
              className="rounded-lg bg-[#0077B5] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#006097]"
            >
              LinkedIn
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
