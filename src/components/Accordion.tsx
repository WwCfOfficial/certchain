"use client";

import { useState } from "react";

interface AccordionProps {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  color?: string;
}

const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  cyan: { bg: "bg-cyan-400", text: "text-white" },
  blue: { bg: "bg-blue-500", text: "text-white" },
  purple: { bg: "bg-purple-500", text: "text-white" },
  green: { bg: "bg-emerald-500", text: "text-white" },
  amber: { bg: "bg-amber-500", text: "text-white" },
};

export default function Accordion({
  title,
  children,
  defaultOpen = false,
  color = "cyan",
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const colorStyle = COLOR_MAP[color] || COLOR_MAP.cyan;

  return (
    <div className="mb-4 overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
      <button
        onClick={() => setOpen(!open)}
        className={`flex w-full items-center justify-between px-5 py-4 text-left font-semibold transition-colors ${colorStyle.bg} ${colorStyle.text}`}
      >
        <span>{title}</span>
        <svg
          className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {open && (
        <div className="bg-white px-5 py-4 dark:bg-zinc-900">
          {children}
        </div>
      )}
    </div>
  );
}
