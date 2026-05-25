"use client";

import { useState } from "react";
import { CertificateData, CertificateType, MintRequest } from "@/types/certificate";

interface MintFormProps {
  onMinted: (certificate: CertificateData) => void;
}

const CERTIFICATE_TYPES: { value: CertificateType; label: string }[] = [
  { value: "university", label: "University Certificate" },
  { value: "event", label: "Event Participation" },
  { value: "workshop", label: "Workshop Completion" },
  { value: "competition", label: "Competition Achievement" },
];

export default function MintForm({ onMinted }: MintFormProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [skillInput, setSkillInput] = useState("");
  const [form, setForm] = useState<MintRequest>({
    recipientAddress: "",
    recipientName: "",
    recipientEmail: "",
    courseName: "",
    issuerName: "",
    issueDate: new Date().toISOString().split("T")[0],
    certificateType: "university",
    description: "",
    skills: [],
    grade: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const addSkill = () => {
    if (skillInput.trim() && !form.skills?.includes(skillInput.trim())) {
      setForm((prev) => ({
        ...prev,
        skills: [...(prev.skills || []), skillInput.trim()],
      }));
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills?.filter((s) => s !== skill),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to mint certificate");
      }

      const data = await res.json();
      onMinted(data.certificate);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm text-zinc-900 transition-colors focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:focus:border-blue-400";
  const labelClass =
    "block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="recipientName" className={labelClass}>
            Recipient Name *
          </label>
          <input
            id="recipientName"
            name="recipientName"
            type="text"
            required
            value={form.recipientName}
            onChange={handleChange}
            className={inputClass}
            placeholder="John Doe"
          />
        </div>

        <div>
          <label htmlFor="recipientEmail" className={labelClass}>
            Recipient Email *
          </label>
          <input
            id="recipientEmail"
            name="recipientEmail"
            type="email"
            required
            value={form.recipientEmail}
            onChange={handleChange}
            className={inputClass}
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="recipientAddress" className={labelClass}>
          Wallet Address
        </label>
        <input
          id="recipientAddress"
          name="recipientAddress"
          type="text"
          value={form.recipientAddress}
          onChange={handleChange}
          className={inputClass}
          placeholder="0x... (optional, for NFT ownership)"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="courseName" className={labelClass}>
            Course / Certificate Name *
          </label>
          <input
            id="courseName"
            name="courseName"
            type="text"
            required
            value={form.courseName}
            onChange={handleChange}
            className={inputClass}
            placeholder="Advanced Blockchain Development"
          />
        </div>

        <div>
          <label htmlFor="issuerName" className={labelClass}>
            Issuing Organization *
          </label>
          <input
            id="issuerName"
            name="issuerName"
            type="text"
            required
            value={form.issuerName}
            onChange={handleChange}
            className={inputClass}
            placeholder="MIT, Coursera, etc."
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="certificateType" className={labelClass}>
            Certificate Type *
          </label>
          <select
            id="certificateType"
            name="certificateType"
            value={form.certificateType}
            onChange={handleChange}
            className={inputClass}
          >
            {CERTIFICATE_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="issueDate" className={labelClass}>
            Issue Date *
          </label>
          <input
            id="issueDate"
            name="issueDate"
            type="date"
            required
            value={form.issueDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="grade" className={labelClass}>
            Grade
          </label>
          <input
            id="grade"
            name="grade"
            type="text"
            value={form.grade}
            onChange={handleChange}
            className={inputClass}
            placeholder="A+, Pass, 95%"
          />
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          className={inputClass}
          placeholder="Brief description of the certificate..."
        />
      </div>

      <div>
        <label className={labelClass}>Skills</label>
        <div className="flex gap-2">
          <input
            type="text"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addSkill();
              }
            }}
            className={inputClass}
            placeholder="Add a skill..."
          />
          <button
            type="button"
            onClick={addSkill}
            className="shrink-0 rounded-lg bg-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-300 dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
          >
            Add
          </button>
        </div>
        {form.skills && form.skills.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {form.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="hover:text-blue-900 dark:hover:text-blue-100"
                >
                  x
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Minting on Blockchain..." : "Mint NFT Certificate"}
      </button>
    </form>
  );
}
