"use client";

import { FileAttachment } from "@/types/content";

interface FileAttachmentCardProps {
  attachment: FileAttachment;
  onRemove?: (id: string) => void;
}

const ICON_MAP: Record<string, { icon: string; color: string }> = {
  "application/pdf": { icon: "PDF", color: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300" },
  "application/msword": { icon: "DOC", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": { icon: "DOCX", color: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300" },
  "application/vnd.ms-excel": { icon: "XLS", color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": { icon: "XLSX", color: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300" },
  "application/vnd.ms-powerpoint": { icon: "PPT", color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" },
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": { icon: "PPTX", color: "bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300" },
  "text/plain": { icon: "TXT", color: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" },
  "application/zip": { icon: "ZIP", color: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300" },
};

function getFileIcon(type: string): { icon: string; color: string } {
  if (ICON_MAP[type]) return ICON_MAP[type];
  if (type.startsWith("image/")) return { icon: "IMG", color: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300" };
  if (type.startsWith("video/")) return { icon: "VID", color: "bg-pink-100 text-pink-700 dark:bg-pink-900 dark:text-pink-300" };
  if (type.startsWith("audio/")) return { icon: "AUD", color: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300" };
  return { icon: "FILE", color: "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300" };
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function FileAttachmentCard({
  attachment,
  onRemove,
}: FileAttachmentCardProps) {
  const { icon, color } = getFileIcon(attachment.type);
  const isImage = attachment.type.startsWith("image/");

  return (
    <div className="group flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-750">
      {isImage ? (
        <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md bg-zinc-200 dark:bg-zinc-700">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={attachment.url}
            alt={attachment.name}
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-xs font-bold ${color}`}
        >
          {icon}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <a
          href={attachment.url}
          target="_blank"
          rel="noopener noreferrer"
          download={attachment.name}
          className="block truncate text-sm font-medium text-zinc-900 hover:text-blue-600 dark:text-white dark:hover:text-blue-400"
        >
          {attachment.name}
        </a>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          {formatFileSize(attachment.size)}
        </p>
      </div>

      {onRemove && (
        <button
          onClick={() => onRemove(attachment.id)}
          className="shrink-0 rounded-md p-1 text-zinc-400 opacity-0 transition-opacity hover:text-red-500 group-hover:opacity-100"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
