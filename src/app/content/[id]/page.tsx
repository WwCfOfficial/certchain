"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import Accordion from "@/components/Accordion";
import FileAttachmentCard from "@/components/FileAttachmentCard";
import ContentSidebar from "@/components/ContentSidebar";
import { ContentPage } from "@/types/content";

const SECTION_COLORS = ["cyan", "blue", "purple", "green", "amber"];

export default function ContentViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [page, setPage] = useState<ContentPage | null>(null);
  const [allPages, setAllPages] = useState<ContentPage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([
      fetch(`/api/pages/${id}`).then((r) => r.json()),
      fetch("/api/pages").then((r) => r.json()),
    ])
      .then(([pageData, pagesData]) => {
        if (cancelled) return;
        if (pageData.error) {
          setError(pageData.error);
        } else {
          setPage(pageData.page);
        }
        setAllPages(pagesData.pages || []);
      })
      .catch(() => {
        if (!cancelled) setError("Failed to load page");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)]">
        <div className="flex flex-1 items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="text-center">
          <h2 className="mb-2 text-xl font-bold text-zinc-900 dark:text-white">
            Page Not Found
          </h2>
          <p className="mb-4 text-zinc-500">{error || "Page does not exist"}</p>
          <Link
            href="/content"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            Back to Content
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col md:flex-row">
      <ContentSidebar pages={allPages} activePageId={id} />

      <div className="flex-1 p-6 md:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
                {page.title}
              </h1>
              {page.description && (
                <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                  {page.description}
                </p>
              )}
              <p className="mt-2 text-xs text-zinc-400">
                Last updated {new Date(page.updatedAt).toLocaleDateString()}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <Link
                href={`/content/${id}/edit`}
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                Edit
              </Link>
            </div>
          </div>

          {page.attachments.length > 0 && (
            <div className="mb-6">
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Page Attachments
              </h2>
              <div className="grid gap-2 sm:grid-cols-2">
                {page.attachments.map((att) => (
                  <FileAttachmentCard key={att.id} attachment={att} />
                ))}
              </div>
            </div>
          )}

          {page.sections.length > 0 ? (
            <div>
              {page.sections
                .sort((a, b) => a.order - b.order)
                .map((section, idx) => (
                  <Accordion
                    key={section.id}
                    title={section.title}
                    defaultOpen={!section.collapsed}
                    color={SECTION_COLORS[idx % SECTION_COLORS.length]}
                  >
                    <div className="prose prose-zinc max-w-none dark:prose-invert">
                      {section.body.split("\n").map((line, i) => (
                        <p key={i} className={line.trim() === "" ? "h-4" : ""}>
                          {line}
                        </p>
                      ))}
                    </div>

                    {section.attachments.length > 0 && (
                      <div className="mt-4 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                          Attachments
                        </h4>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {section.attachments.map((att) => (
                            <FileAttachmentCard
                              key={att.id}
                              attachment={att}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </Accordion>
                ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-300 bg-zinc-50 p-12 text-center dark:border-zinc-700 dark:bg-zinc-900">
              <p className="text-zinc-500">
                This page has no sections yet.{" "}
                <Link
                  href={`/content/${id}/edit`}
                  className="text-blue-600 hover:underline"
                >
                  Add sections
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
