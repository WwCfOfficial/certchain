"use client";

import Link from "next/link";
import { ContentPage } from "@/types/content";

interface ContentSidebarProps {
  pages: ContentPage[];
  activePageId?: string;
}

export default function ContentSidebar({
  pages,
  activePageId,
}: ContentSidebarProps) {
  return (
    <aside className="w-full shrink-0 border-r border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 md:w-72">
      <div className="p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            Content Pages
          </h2>
          <Link
            href="/content/create"
            className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-blue-700"
          >
            + New
          </Link>
        </div>

        {pages.length === 0 ? (
          <p className="text-sm text-zinc-400 dark:text-zinc-500">
            No pages yet. Create your first page.
          </p>
        ) : (
          <nav className="space-y-1">
            {pages.map((page) => {
              const isActive = page.id === activePageId;
              return (
                <Link
                  key={page.id}
                  href={`/content/${page.id}`}
                  className={`block rounded-lg px-3 py-2.5 text-sm transition-colors ${
                    isActive
                      ? "bg-blue-50 font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
                      : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <svg
                      className={`h-4 w-4 shrink-0 ${
                        isActive
                          ? "text-blue-500"
                          : "text-zinc-400 dark:text-zinc-500"
                      }`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                    <span className="truncate">{page.title}</span>
                  </div>
                  <p className="mt-0.5 truncate pl-6 text-xs text-zinc-400 dark:text-zinc-500">
                    {page.sections.length} section{page.sections.length !== 1 ? "s" : ""} &middot;{" "}
                    {page.attachments.length} file{page.attachments.length !== 1 ? "s" : ""}
                  </p>
                </Link>
              );
            })}
          </nav>
        )}
      </div>
    </aside>
  );
}
