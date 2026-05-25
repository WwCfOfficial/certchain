import Link from "next/link";

const features = [
  {
    title: "NFT Certificates",
    description:
      "Convert certificates into blockchain-backed NFTs. Permanent ownership proof that is impossible to fake.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    color: "blue",
    useCases: ["University certificates", "Event participation", "Workshops", "Competitions"],
  },
  {
    title: "AI Fake Detection",
    description:
      "Advanced AI-powered analysis to detect edited or fake certificates using multiple verification methods.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    color: "purple",
    useCases: ["OCR text checking", "Signature validation", "Font mismatch detection", "Image tampering detection"],
  },
  {
    title: "LinkedIn Integration",
    description:
      "Share verified certificates as LinkedIn badges and credentials. Build your professional profile with blockchain-verified achievements.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    color: "sky",
    useCases: ["Add credentials to profile", "Share as posts", "Open Badge v2.0 standard", "Verifiable credential URLs"],
  },
  {
    title: "AI + Blockchain Combined",
    description:
      "The ultimate verification: AI analyzes the document while blockchain proves the record. Double-layer trust.",
    icon: (
      <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
      </svg>
    ),
    color: "amber",
    useCases: ["Tamper-proof records", "Instant verification", "Fraud prevention", "Permanent storage"],
  },
];

const COLOR_MAP: Record<string, { bg: string; text: string; border: string; badge: string }> = {
  blue: {
    bg: "bg-blue-50 dark:bg-blue-950",
    text: "text-blue-600 dark:text-blue-400",
    border: "border-blue-100 dark:border-blue-900",
    badge: "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300",
  },
  purple: {
    bg: "bg-purple-50 dark:bg-purple-950",
    text: "text-purple-600 dark:text-purple-400",
    border: "border-purple-100 dark:border-purple-900",
    badge: "bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300",
  },
  sky: {
    bg: "bg-sky-50 dark:bg-sky-950",
    text: "text-sky-600 dark:text-sky-400",
    border: "border-sky-100 dark:border-sky-900",
    badge: "bg-sky-100 text-sky-700 dark:bg-sky-900 dark:text-sky-300",
  },
  amber: {
    bg: "bg-amber-50 dark:bg-amber-950",
    text: "text-amber-600 dark:text-amber-400",
    border: "border-amber-100 dark:border-amber-900",
    badge: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white px-4 py-20 dark:from-zinc-900 dark:to-zinc-950 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-500" />
            AI + Blockchain Powered
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-6xl">
            NFT Certificates with
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI Fraud Detection
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
            Issue tamper-proof certificates as NFTs on the blockchain. Detect
            fake certificates with AI. Share on LinkedIn as verified credentials.
          </p>
          <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/mint"
              className="inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-8 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Mint Certificate
            </Link>
            <Link
              href="/verify"
              className="inline-flex h-12 items-center justify-center rounded-full border border-zinc-300 bg-white px-8 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
            >
              Verify Certificate
            </Link>
            <Link
              href="/detect"
              className="inline-flex h-12 items-center justify-center rounded-full border border-purple-300 bg-white px-8 text-sm font-semibold text-purple-700 transition-colors hover:bg-purple-50 dark:border-purple-700 dark:bg-zinc-800 dark:text-purple-300 dark:hover:bg-zinc-700"
            >
              AI Detection
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-3 text-3xl font-bold text-zinc-900 dark:text-white">
              Complete Certificate Platform
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Everything you need for issuing, verifying, and sharing
              blockchain-backed certificates.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {features.map((feature) => {
              const colors = COLOR_MAP[feature.color];
              return (
                <div
                  key={feature.title}
                  className={`rounded-2xl border ${colors.border} p-8 transition-shadow hover:shadow-lg`}
                >
                  <div
                    className={`mb-4 inline-flex rounded-xl ${colors.bg} p-3 ${colors.text}`}
                  >
                    {feature.icon}
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-zinc-900 dark:text-white">
                    {feature.title}
                  </h3>
                  <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
                    {feature.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {feature.useCases.map((uc) => (
                      <span
                        key={uc}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${colors.badge}`}
                      >
                        {uc}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-zinc-50 px-4 py-20 dark:bg-zinc-900 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-12 text-center text-3xl font-bold text-zinc-900 dark:text-white">
            How It Works
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              {
                step: "1",
                title: "Issue Certificate",
                desc: "Fill in certificate details and mint as an NFT on the blockchain.",
              },
              {
                step: "2",
                title: "AI Verification",
                desc: "Our AI analyzes the certificate for authenticity using OCR, font, and tampering detection.",
              },
              {
                step: "3",
                title: "Share & Verify",
                desc: "Share on LinkedIn as a badge or credential. Anyone can verify using the blockchain.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-bold text-white">
                  {item.step}
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 px-4 py-8 dark:border-zinc-800">
        <div className="mx-auto max-w-6xl text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>CertChain - NFT Certificate Platform with AI Verification</p>
          <p className="mt-1">
            Powered by Ethereum, Next.js, and AI Detection
          </p>
        </div>
      </footer>
    </div>
  );
}
