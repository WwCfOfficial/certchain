import { CertificateData, LinkedInBadge, OpenBadgeV2 } from "@/types/certificate";
import CryptoJS from "crypto-js";

export function generateLinkedInShareUrl(certificate: CertificateData): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const certUrl = `${baseUrl}/verify/${certificate.id}`;

  const params = new URLSearchParams({
    startTask: "CERTIFICATION_NAME",
    name: `${certificate.courseName}`,
    organizationName: certificate.issuerName,
    issueYear: new Date(certificate.issueDate).getFullYear().toString(),
    issueMonth: (new Date(certificate.issueDate).getMonth() + 1).toString(),
    certUrl: certUrl,
    certId: certificate.id,
  });

  if (certificate.expiryDate) {
    params.set(
      "expirationYear",
      new Date(certificate.expiryDate).getFullYear().toString()
    );
    params.set(
      "expirationMonth",
      (new Date(certificate.expiryDate).getMonth() + 1).toString()
    );
  }

  return `https://www.linkedin.com/profile/add?${params.toString()}`;
}

export function generateLinkedInPostUrl(
  certificate: CertificateData
): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const certUrl = `${baseUrl}/verify/${certificate.id}`;

  const text = `I just earned my "${certificate.courseName}" certificate from ${certificate.issuerName}! Verified on blockchain. #CertChain #NFTCertificate #${certificate.certificateType}`;

  const params = new URLSearchParams({
    mini: "true",
    url: certUrl,
    title: `${certificate.courseName} - Blockchain Verified Certificate`,
    summary: text,
  });

  return `https://www.linkedin.com/sharing/share-offsite/?${params.toString()}`;
}

export function generateLinkedInBadge(
  certificate: CertificateData
): LinkedInBadge {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  return {
    name: certificate.courseName,
    description:
      certificate.description ||
      `Certificate of ${certificate.certificateType} awarded to ${certificate.recipientName}`,
    issuer: certificate.issuerName,
    issueDate: certificate.issueDate,
    expiryDate: certificate.expiryDate,
    credentialId: certificate.id,
    credentialUrl: `${baseUrl}/verify/${certificate.id}`,
    skills: certificate.skills || [],
    imageUrl: certificate.imageUri,
  };
}

export function generateOpenBadge(certificate: CertificateData): OpenBadgeV2 {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const emailHash = CryptoJS.SHA256(
    certificate.recipientEmail.toLowerCase().trim()
  ).toString();

  return {
    "@context": "https://w3id.org/openbadges/v2",
    type: "Assertion",
    id: `${baseUrl}/api/badges/${certificate.id}`,
    name: certificate.courseName,
    description:
      certificate.description ||
      `Certificate of ${certificate.certificateType} completion`,
    image: certificate.imageUri || `${baseUrl}/api/certificates/${certificate.id}/image`,
    criteria: {
      narrative: `Successfully completed ${certificate.courseName} issued by ${certificate.issuerName}`,
    },
    issuer: {
      id: `${baseUrl}/api/issuer`,
      type: "Profile",
      name: certificate.issuerName,
      url: baseUrl,
    },
    issuedOn: certificate.issueDate,
    recipient: {
      type: "email",
      identity: `sha256$${emailHash}`,
      hashed: true,
    },
    verification: {
      type: "BlockchainVerification",
      creator: certificate.contentHash,
    },
  };
}
