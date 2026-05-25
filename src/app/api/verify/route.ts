import { NextResponse } from "next/server";
import {
  getCertificate,
  getCertificateByHash,
  getCertificateByTokenId,
} from "@/lib/certificate-store";
import {
  verifyContentHash,
  simulateVerify,
  simulateVerifyByHash,
} from "@/lib/blockchain";
import { analyzeCertificate } from "@/lib/ai-detection";
import { VerificationResult } from "@/types/certificate";

export async function POST(request: Request) {
  const body = await request.json();
  const { certificateId, tokenId, contentHash, extractedText, metadata } = body;

  let certificate;
  if (certificateId) {
    certificate = getCertificate(certificateId);
  } else if (tokenId !== undefined) {
    certificate = getCertificateByTokenId(tokenId);
  } else if (contentHash) {
    certificate = getCertificateByHash(contentHash);
  }

  const result: VerificationResult = {
    verified: false,
    onChain: false,
    revoked: false,
  };

  if (certificate) {
    result.certificate = certificate;
    result.revoked = certificate.revoked || false;

    if (certificate.contentHash) {
      const hashValid = verifyContentHash(
        certificate,
        certificate.contentHash
      );
      result.verified = hashValid && !result.revoked;
    }

    if (certificate.tokenId !== undefined) {
      const blockchainRecord = simulateVerify(certificate.tokenId);
      if (blockchainRecord) {
        result.onChain = true;
        result.blockchainData = {
          tokenId: blockchainRecord.tokenId,
          owner: blockchainRecord.owner,
          contentHash: blockchainRecord.contentHash,
          transactionHash: blockchainRecord.transactionHash,
        };
      }
    }
  } else if (contentHash) {
    const blockchainRecord = simulateVerifyByHash(contentHash);
    if (blockchainRecord) {
      result.onChain = true;
      result.blockchainData = {
        tokenId: blockchainRecord.tokenId,
        owner: blockchainRecord.owner,
        contentHash: blockchainRecord.contentHash,
        transactionHash: blockchainRecord.transactionHash,
      };
    }
  }

  if (extractedText || metadata) {
    const aiResult = analyzeCertificate({
      extractedText,
      metadata: {
        ...(metadata || {}),
        contentHash: certificate?.contentHash || contentHash || "",
        hashValid: result.verified ? "true" : "false",
        onChain: result.onChain ? "true" : "false",
      },
    });
    result.aiAnalysis = aiResult;
  }

  return NextResponse.json(result);
}
