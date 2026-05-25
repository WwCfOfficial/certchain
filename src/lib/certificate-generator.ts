import { CertificateData } from "@/types/certificate";

const TYPE_COLORS: Record<string, { primary: string; secondary: string; accent: string }> = {
  university: { primary: "#1a365d", secondary: "#2b6cb0", accent: "#ebf4ff" },
  event: { primary: "#553c9a", secondary: "#805ad5", accent: "#faf5ff" },
  workshop: { primary: "#22543d", secondary: "#38a169", accent: "#f0fff4" },
  competition: { primary: "#c53030", secondary: "#e53e3e", accent: "#fff5f5" },
};

const TYPE_LABELS: Record<string, string> = {
  university: "UNIVERSITY CERTIFICATE",
  event: "EVENT PARTICIPATION CERTIFICATE",
  workshop: "WORKSHOP COMPLETION CERTIFICATE",
  competition: "COMPETITION ACHIEVEMENT CERTIFICATE",
};

export function generateCertificateSVG(certificate: CertificateData): string {
  const colors = TYPE_COLORS[certificate.certificateType] || TYPE_COLORS.university;
  const label = TYPE_LABELS[certificate.certificateType] || "CERTIFICATE";

  const skillBadges = (certificate.skills || [])
    .slice(0, 6)
    .map(
      (skill, i) =>
        `<rect x="${140 + i * 120}" y="460" width="110" height="28" rx="14" fill="${colors.secondary}" opacity="0.15"/>
         <text x="${195 + i * 120}" y="479" text-anchor="middle" font-size="11" fill="${colors.secondary}" font-family="Georgia, serif">${skill}</text>`
    )
    .join("\n    ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 640" width="900" height="640">
  <defs>
    <linearGradient id="borderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${colors.primary};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${colors.secondary};stop-opacity:1" />
    </linearGradient>
    <pattern id="watermark" patternUnits="userSpaceOnUse" width="200" height="200" patternTransform="rotate(45)">
      <text x="100" y="100" text-anchor="middle" font-size="14" fill="${colors.primary}" opacity="0.03" font-family="Georgia, serif">CERTCHAIN</text>
    </pattern>
  </defs>

  <!-- Outer border -->
  <rect width="900" height="640" rx="8" fill="url(#borderGrad)"/>
  <!-- Inner background -->
  <rect x="12" y="12" width="876" height="616" rx="4" fill="${colors.accent}"/>
  <!-- Watermark -->
  <rect x="12" y="12" width="876" height="616" fill="url(#watermark)"/>

  <!-- Decorative corners -->
  <path d="M 30 60 L 30 30 L 60 30" stroke="${colors.primary}" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M 840 60 L 840 30 L 870 30" stroke="${colors.primary}" stroke-width="3" fill="none" opacity="0.5" transform="scale(-1,1) translate(-900,0)"/>
  <path d="M 30 580 L 30 610 L 60 610" stroke="${colors.primary}" stroke-width="3" fill="none" opacity="0.5"/>
  <path d="M 870 610 L 870 580" stroke="${colors.primary}" stroke-width="3" fill="none" opacity="0.5"/>

  <!-- Header -->
  <text x="450" y="80" text-anchor="middle" font-size="13" fill="${colors.secondary}" font-family="Georgia, serif" letter-spacing="6">${label}</text>
  <line x1="300" y1="95" x2="600" y2="95" stroke="${colors.secondary}" stroke-width="1" opacity="0.4"/>

  <!-- Main title -->
  <text x="450" y="140" text-anchor="middle" font-size="38" fill="${colors.primary}" font-family="Georgia, serif" font-weight="bold">Certificate of Achievement</text>

  <!-- Subtitle -->
  <text x="450" y="180" text-anchor="middle" font-size="16" fill="#666" font-family="Georgia, serif">This is to certify that</text>

  <!-- Recipient name -->
  <text x="450" y="230" text-anchor="middle" font-size="36" fill="${colors.primary}" font-family="Georgia, serif" font-style="italic">${escapeXml(certificate.recipientName)}</text>
  <line x1="200" y1="245" x2="700" y2="245" stroke="${colors.secondary}" stroke-width="1" opacity="0.3"/>

  <!-- Achievement text -->
  <text x="450" y="280" text-anchor="middle" font-size="16" fill="#666" font-family="Georgia, serif">has successfully completed</text>

  <!-- Course name -->
  <text x="450" y="320" text-anchor="middle" font-size="28" fill="${colors.primary}" font-family="Georgia, serif" font-weight="bold">${escapeXml(certificate.courseName)}</text>

  ${certificate.grade ? `<text x="450" y="355" text-anchor="middle" font-size="16" fill="${colors.secondary}" font-family="Georgia, serif">Grade: ${escapeXml(certificate.grade)}</text>` : ""}

  ${certificate.description ? `<text x="450" y="385" text-anchor="middle" font-size="13" fill="#888" font-family="Georgia, serif">${escapeXml(certificate.description.substring(0, 80))}</text>` : ""}

  <!-- Issuer -->
  <text x="450" y="425" text-anchor="middle" font-size="15" fill="#666" font-family="Georgia, serif">Issued by</text>
  <text x="450" y="450" text-anchor="middle" font-size="22" fill="${colors.primary}" font-family="Georgia, serif" font-weight="bold">${escapeXml(certificate.issuerName)}</text>

  <!-- Skills -->
  ${skillBadges}

  <!-- Footer -->
  <line x1="100" y1="510" x2="400" y2="510" stroke="${colors.secondary}" stroke-width="1" opacity="0.3"/>
  <text x="250" y="530" text-anchor="middle" font-size="12" fill="#888" font-family="Georgia, serif">Authorized Signature</text>

  <line x1="500" y1="510" x2="800" y2="510" stroke="${colors.secondary}" stroke-width="1" opacity="0.3"/>
  <text x="650" y="530" text-anchor="middle" font-size="12" fill="#888" font-family="Georgia, serif">Date: ${escapeXml(certificate.issueDate)}</text>

  <!-- Blockchain verification badge -->
  <rect x="320" y="555" width="260" height="35" rx="17" fill="${colors.primary}" opacity="0.9"/>
  <text x="450" y="577" text-anchor="middle" font-size="11" fill="white" font-family="monospace" letter-spacing="1">BLOCKCHAIN VERIFIED | NFT #${certificate.tokenId ?? "PENDING"}</text>

  <!-- Certificate ID -->
  <text x="450" y="610" text-anchor="middle" font-size="9" fill="#aaa" font-family="monospace">ID: ${certificate.id}${certificate.contentHash ? ` | Hash: ${certificate.contentHash.substring(0, 16)}...` : ""}</text>
</svg>`;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
