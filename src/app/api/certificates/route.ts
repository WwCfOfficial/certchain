import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import {
  storeCertificate,
  getAllCertificates,
} from "@/lib/certificate-store";
import { generateContentHash, simulateMint } from "@/lib/blockchain";
import { generateCertificateSVG } from "@/lib/certificate-generator";
import { CertificateData, MintRequest } from "@/types/certificate";

export async function GET() {
  const certificates = getAllCertificates();
  return NextResponse.json({ certificates, total: certificates.length });
}

export async function POST(request: Request) {
  const body: MintRequest = await request.json();

  if (
    !body.recipientName ||
    !body.courseName ||
    !body.issuerName ||
    !body.issueDate ||
    !body.certificateType
  ) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  const id = uuidv4();

  const certificate: CertificateData = {
    id,
    recipientName: body.recipientName,
    recipientEmail: body.recipientEmail,
    courseName: body.courseName,
    issuerName: body.issuerName,
    issueDate: body.issueDate,
    certificateType: body.certificateType,
    description: body.description,
    skills: body.skills,
    grade: body.grade,
  };

  const contentHash = generateContentHash(certificate);
  certificate.contentHash = contentHash;

  const recipientAddress =
    body.recipientAddress || "0x0000000000000000000000000000000000000000";
  const blockchainRecord = simulateMint(recipientAddress, contentHash);

  certificate.tokenId = blockchainRecord.tokenId;
  certificate.contractAddress = blockchainRecord.contractAddress;
  certificate.transactionHash = blockchainRecord.transactionHash;
  certificate.mintedAt = new Date().toISOString();
  certificate.revoked = false;

  const svg = generateCertificateSVG(certificate);
  certificate.imageUri = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

  storeCertificate(certificate);

  return NextResponse.json(
    {
      certificate,
      blockchain: blockchainRecord,
      message: "Certificate minted successfully",
    },
    { status: 201 }
  );
}
