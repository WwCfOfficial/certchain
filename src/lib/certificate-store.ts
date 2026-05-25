import { CertificateData } from "@/types/certificate";

const certificates: Map<string, CertificateData> = new Map();

export function storeCertificate(cert: CertificateData): void {
  certificates.set(cert.id, cert);
}

export function getCertificate(id: string): CertificateData | undefined {
  return certificates.get(id);
}

export function getAllCertificates(): CertificateData[] {
  return Array.from(certificates.values());
}

export function getCertificatesByRecipient(email: string): CertificateData[] {
  return Array.from(certificates.values()).filter(
    (c) => c.recipientEmail === email
  );
}

export function getCertificateByTokenId(
  tokenId: number
): CertificateData | undefined {
  return Array.from(certificates.values()).find((c) => c.tokenId === tokenId);
}

export function getCertificateByHash(
  hash: string
): CertificateData | undefined {
  return Array.from(certificates.values()).find(
    (c) => c.contentHash === hash
  );
}

export function revokeCertificate(id: string): boolean {
  const cert = certificates.get(id);
  if (cert) {
    cert.revoked = true;
    certificates.set(id, cert);
    return true;
  }
  return false;
}
