"use client";

import { useState, useEffect, useRef, use } from "react";
import { useRouter } from "next/navigation";
import FileAttachmentCard from "@/components/FileAttachmentCard";
import { ContentPage, FileAttachment } from "@/types/content";

interface SectionDraft {
  id?: string;
  title: string;
  body: string;
  collapsed: boolean;
  attachments: FileAttachment[];
}

export default function EditContentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const sectionFileRefs = useRef<Map<number, HTMLInputElement>>(new Map());

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sections, setSections] = useState<SectionDraft[]>([]);
  const [pageAttachments, setPageAttachments] = useState<FileAttachment[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/pages/${id}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.error) {
          setError(data.error);
        } else {
          const page: ContentPage = data.page;
          setTitle(page.title);
          setDescription(page.description);
          setSections(
            page.sections.map((s) => ({
              id: s.id,
              title: s.title,
              body: s.body,
              collapsed: s.collapsed,
              attachments: s.attachments,
            }))
          );
          setPageAttachments(page.attachments);
        }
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

  async function uploadFiles(files: FileList): Promise<FileAttachment[]> {
    setUploading(true);
    try {
      const formData = new FormData();
      for (let i = 0; i < files.length; i++) {
        formData.append("files", files[i]);
      }
      const res = await fetch("/api/pages/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      return data.attachments || [];
    } catch {
      return [];
    } finally {
      setUploading(false);
    }
  }

  async function handlePageFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files || e.target.files.length === 0) return;
    const uploaded = await uploadFiles(e.target.files);
    setPageAttachments((prev) => [...prev, ...uploaded]);
    e.target.value = "";
  }

  async function handleSectionFileUpload(
    sectionIndex: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    if (!e.target.files || e.target.files.length === 0) return;
    const uploaded = await uploadFiles(e.target.files);
    setSections((prev) =>
      prev.map((s, i) =>
        i === sectionIndex
          ? { ...s, attachments: [...s.attachments, ...uploaded] }
          : s
      )
    );
    e.target.value = "";
  }

  function addSection() {
    setSections((prev) => [
      ...prev,
      { title: "", body: "", collapsed: false, attachments: [] },
    ]);
  }

  function removeSection(index: number) {
    setSections((prev) => prev.filter((_, i) => i !== index));
  }

  function updateSection(index: number, updates: Partial<SectionDraft>) {
    setSections((prev) =>
      prev.map((s, i) => (i === index ? { ...s, ...updates } : s))
    );
  }

  function removeSectionAttachment(sectionIndex: number, attachmentId: string) {
    setSections((prev) =>
      prev.map((s, i) =>
        i === sectionIndex
          ? {
              ...s,
              attachments: s.attachments.filter((a) => a.id !== attachmentId),
            }
          : s
      )
    );
  }

  async function handleDelete() {
    if (!confirm("Are you sure you want to delete this page?")) return;
    try {
      await fetch(`/api/pages/${id}`, { method: "DELETE" });
      router.push("/content");
    } catch {
      setError("Failed to delete page");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/pages/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          sections: sections
            .filter((s) => s.title.trim() || s.body.trim())
            .map((s, i) => ({
              id: s.id,
              title: s.title.trim() || `Section ${i + 1}`,
              body: s.body,
              collapsed: s.collapsed,
              order: i,
              attachments: s.attachments,
            })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update page");
        return;
      }

      router.push(`/content/${id}`);
    } catch {
      setError("Failed to update page");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            Edit Page
          </h1>
          <button
            onClick={handleDelete}
            className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-950"
          >
            Delete Page
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Page Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
              />
            </div>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Page Attachments
              </label>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
              >
                {uploading ? "Uploading..." : "Upload Files"}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handlePageFileUpload}
                className="hidden"
                accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.png,.jpg,.jpeg,.gif,.svg,.mp4,.mp3,.wav"
              />
            </div>
            {pageAttachments.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {pageAttachments.map((att) => (
                  <FileAttachmentCard
                    key={att.id}
                    attachment={att}
                    onRemove={(attId) =>
                      setPageAttachments((prev) =>
                        prev.filter((a) => a.id !== attId)
                      )
                    }
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="mb-4 flex items-center justify-between">
              <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Sections
              </label>
              <button
                type="button"
                onClick={addSection}
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
              >
                <svg
                  className="h-3.5 w-3.5"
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
                Add Section
              </button>
            </div>

            <div className="space-y-6">
              {sections.map((section, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      Section {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeSection(idx)}
                      className="text-xs text-red-500 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="text"
                      value={section.title}
                      onChange={(e) =>
                        updateSection(idx, { title: e.target.value })
                      }
                      placeholder="Section title"
                      className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                    />

                    <textarea
                      value={section.body}
                      onChange={(e) =>
                        updateSection(idx, { body: e.target.value })
                      }
                      placeholder="Section content..."
                      rows={5}
                      className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white"
                    />

                    <div className="flex items-center gap-4">
                      <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                        <input
                          type="checkbox"
                          checked={section.collapsed}
                          onChange={(e) =>
                            updateSection(idx, {
                              collapsed: e.target.checked,
                            })
                          }
                          className="rounded border-zinc-300 dark:border-zinc-600"
                        />
                        Start collapsed
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          const input = sectionFileRefs.current.get(idx);
                          if (input) input.click();
                        }}
                        disabled={uploading}
                        className="text-xs text-blue-600 hover:text-blue-700 disabled:opacity-50 dark:text-blue-400"
                      >
                        Attach files
                      </button>
                      <input
                        ref={(el) => {
                          if (el) sectionFileRefs.current.set(idx, el);
                        }}
                        type="file"
                        multiple
                        onChange={(e) => handleSectionFileUpload(idx, e)}
                        className="hidden"
                        accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.zip,.png,.jpg,.jpeg,.gif,.svg,.mp4,.mp3,.wav"
                      />
                    </div>

                    {section.attachments.length > 0 && (
                      <div className="mt-2 grid gap-2 sm:grid-cols-2">
                        {section.attachments.map((att) => (
                          <FileAttachmentCard
                            key={att.id}
                            attachment={att}
                            onRemove={(attId) =>
                              removeSectionAttachment(idx, attId)
                            }
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-3 border-t border-zinc-200 pt-6 dark:border-zinc-700">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button
              type="button"
              onClick={() => router.push(`/content/${id}`)}
              className="rounded-lg border border-zinc-300 px-6 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
