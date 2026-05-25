import DetectionPanel from "@/components/DetectionPanel";

export default function DetectPage() {
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            AI Fake Certificate Detection
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Use AI-powered analysis to detect edited or fake certificates.
            Combines OCR text checking, signature validation, font mismatch
            detection, and image tampering analysis.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <DetectionPanel />
        </div>

        <div className="mt-8 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
            Detection Methods
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "OCR Text Checking",
                desc: "Analyzes extracted text for consistency, proper formatting, certificate keywords, and potential OCR artifacts from editing.",
              },
              {
                name: "Signature Validation",
                desc: "Checks for signature authority indicators such as Director, Dean, Registrar, and other official titles.",
              },
              {
                name: "Font Mismatch Detection",
                desc: "Detects unusual font usage patterns including too many fonts, missing embedded fonts, and multiple text layers.",
              },
              {
                name: "Image Tampering Detection",
                desc: "Analyzes metadata for editing software traces, resolution inconsistencies, compression artifacts, and alpha channels.",
              },
              {
                name: "Blockchain Verification",
                desc: "Cross-references the certificate against on-chain records to verify the content hash and NFT ownership.",
              },
            ].map((method) => (
              <div
                key={method.name}
                className="rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800"
              >
                <h4 className="mb-1 text-sm font-semibold text-zinc-900 dark:text-white">
                  {method.name}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {method.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
