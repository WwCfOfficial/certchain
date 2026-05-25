import CryptoJS from "crypto-js";
import { CertificateData } from "@/types/certificate";

export function generateContentHash(certificate: CertificateData): string {
  const data = JSON.stringify({
    recipientName: certificate.recipientName,
    recipientEmail: certificate.recipientEmail,
    courseName: certificate.courseName,
    issuerName: certificate.issuerName,
    issueDate: certificate.issueDate,
    certificateType: certificate.certificateType,
    description: certificate.description,
    skills: certificate.skills,
    grade: certificate.grade,
  });
  return "0x" + CryptoJS.SHA256(data).toString(CryptoJS.enc.Hex);
}

export function generateTokenMetadata(certificate: CertificateData): object {
  return {
    name: `${certificate.courseName} - Certificate`,
    description: `Certificate of ${certificate.certificateType} completion awarded to ${certificate.recipientName} by ${certificate.issuerName}`,
    image: certificate.imageUri || "",
    external_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/verify/${certificate.id}`,
    attributes: [
      { trait_type: "Recipient", value: certificate.recipientName },
      { trait_type: "Course", value: certificate.courseName },
      { trait_type: "Issuer", value: certificate.issuerName },
      { trait_type: "Type", value: certificate.certificateType },
      { trait_type: "Issue Date", value: certificate.issueDate },
      ...(certificate.grade
        ? [{ trait_type: "Grade", value: certificate.grade }]
        : []),
      ...(certificate.skills
        ? certificate.skills.map((s) => ({ trait_type: "Skill", value: s }))
        : []),
    ],
    properties: {
      contentHash: certificate.contentHash,
      verified: true,
      revoked: certificate.revoked || false,
    },
  };
}

export function verifyContentHash(
  certificate: CertificateData,
  expectedHash: string
): boolean {
  const computedHash = generateContentHash(certificate);
  return computedHash === expectedHash;
}

export interface SimulatedBlockchainRecord {
  tokenId: number;
  owner: string;
  contentHash: string;
  transactionHash: string;
  blockNumber: number;
  timestamp: number;
  contractAddress: string;
}

const simulatedBlockchain: Map<number, SimulatedBlockchainRecord> = new Map();
let nextTokenId = 0;

export function simulateMint(
  recipientAddress: string,
  contentHash: string
): SimulatedBlockchainRecord {
  const tokenId = nextTokenId++;
  const record: SimulatedBlockchainRecord = {
    tokenId,
    owner: recipientAddress,
    contentHash,
    transactionHash:
      "0x" + CryptoJS.SHA256(String(Date.now() + tokenId)).toString(),
    blockNumber: 1000000 + tokenId,
    timestamp: Date.now(),
    contractAddress:
      process.env.NEXT_PUBLIC_CONTRACT_ADDRESS ||
      "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  };
  simulatedBlockchain.set(tokenId, record);
  return record;
}

export function simulateVerify(
  tokenId: number
): SimulatedBlockchainRecord | undefined {
  return simulatedBlockchain.get(tokenId);
}

export function simulateVerifyByHash(
  contentHash: string
): SimulatedBlockchainRecord | undefined {
  for (const record of simulatedBlockchain.values()) {
    if (record.contentHash === contentHash) {
      return record;
    }
  }
  return undefined;
}
