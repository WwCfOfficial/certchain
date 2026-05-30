"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ContentSidebar from "@/components/ContentSidebar";
import { ContentPage } from "@/types/content";

export default function ContentListPage() {
  const [pages, setPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/pages")
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setPages(data.pages || []);
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col md:flex-row">
      <ContentSidebar pages={pages} />

      <div className="flex-1 p-6 md:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Content Pages
              </h1>
              <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                Create pages with rich content and file attachments
              </p>
            </div>
            <Link
              href="/content/create"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
            >
              Create Page
            </Link>
          </div>

          {loading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800"
                />
              ))}
            </div>
          ) : pages.length === 0 ? (
            <div className="rounded-xl border-2 border-dashed border-zinc-300 bg-zinc-50 px-6 py-16 text-center dark:border-zinc-700 dark:bg-zinc-900">
              <svg
                className="mx-auto mb-4 h-12 w-12 text-zinc-300 dark:text-zinc-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <h3 className="mb-2 text-lg font-semibold text-zinc-700 dark:text-zinc-300">
                No pages yet
              </h3>
              <p className="mb-6 text-sm text-zinc-500 dark:text-zinc-400">
                Create your first content page with rich text, expandable
                sections, and file attachments.
              </p>
              <Link
                href="/content/create"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Create Your First Page
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {pages.map((page) => (
                <Link
                  key={page.id}
                  href={`/content/${page.id}`}
                  className="block rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
                >
                  <div className="flex items-start justify-between">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                        {page.title}
                      </h3>
                      {page.description && (
                        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                          {page.description}
                        </p>
                      )}
                      <div className="mt-3 flex items-center gap-4 text-xs text-zinc-400 dark:text-zinc-500">
                        <span>
                          {page.sections.length} section
                          {page.sections.length !== 1 ? "s" : ""}
                        </span>
                        <span>
                          {page.attachments.length +
                            page.sections.reduce(
                              (sum, s) => sum + s.attachments.length,
                              0
                            )}{" "}
                          file
                          {page.attachments.length +
                            page.sections.reduce(
                              (sum, s) => sum + s.attachments.length,
                              0
                            ) !==
                          1
                            ? "s"
                            : ""}
                        </span>
                        <span>
                          Updated{" "}
                          {new Date(page.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <svg
                      className="h-5 w-5 shrink-0 text-zinc-300 dark:text-zinc-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
