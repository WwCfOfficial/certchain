export type CertificateType =
  | "university"
  | "event"
  | "workshop"
  | "competition";

export interface CertificateData {
  id: string;
  recipientName: string;
  recipientEmail: string;
  courseName: string;
  issuerName: string;
  issuerLogo?: string;
  issueDate: string;
  expiryDate?: string;
  certificateType: CertificateType;
  description?: string;
  skills?: string[];
  grade?: string;
  contentHash?: string;
  tokenId?: number;
  contractAddress?: string;
  transactionHash?: string;
  mintedAt?: string;
  revoked?: boolean;
  metadataUri?: string;
  imageUri?: string;
}

export interface MintRequest {
  recipientAddress: string;
  recipientName: string;
  recipientEmail: string;
  courseName: string;
  issuerName: string;
  issueDate: string;
  certificateType: CertificateType;
  description?: string;
  skills?: string[];
  grade?: string;
}

export interface VerificationResult {
  verified: boolean;
  onChain: boolean;
  revoked: boolean;
  certificate?: CertificateData;
  blockchainData?: {
    tokenId: number;
    owner: string;
    contentHash: string;
    transactionHash: string;
  };
  aiAnalysis?: AIDetectionResult;
}

export interface AIDetectionResult {
  isAuthentic: boolean;
  confidenceScore: number;
  checks: AICheck[];
  summary: string;
}

export interface AICheck {
  name: string;
  passed: boolean;
  confidence: number;
  details: string;
}

export interface LinkedInBadge {
  name: string;
  description: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId: string;
  credentialUrl: string;
  skills: string[];
  imageUrl?: string;
}

export interface OpenBadgeV2 {
  "@context": string;
  type: string;
  id: string;
  name: string;
  description: string;
  image: string;
  criteria: {
    narrative: string;
  };
  issuer: {
    id: string;
    type: string;
    name: string;
    url: string;
    email?: string;
  };
  issuedOn: string;
  recipient: {
    type: string;
    identity: string;
    hashed: boolean;
  };
  verification: {
    type: string;
    creator?: string;
  };
}
