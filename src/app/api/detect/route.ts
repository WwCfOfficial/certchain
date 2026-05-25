import { NextResponse } from "next/server";
import { analyzeCertificate } from "@/lib/ai-detection";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";

  let extractedText = "";
  let metadata: Record<string, string> = {};

  if (contentType.includes("application/json")) {
    const body = await request.json();
    extractedText = body.text || "";
    metadata = body.metadata || {};
  } else if (contentType.includes("multipart/form-data")) {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    extractedText = (formData.get("text") as string) || "";
    const metadataStr = formData.get("metadata") as string;

    if (metadataStr) {
      try {
        metadata = JSON.parse(metadataStr);
      } catch {
        metadata = {};
      }
    }

    if (file) {
      metadata.fileName = file.name;
      metadata.fileSize = file.size.toString();
      metadata.fileType = file.type;

      if (file.size > 10 * 1024 * 1024) {
        return NextResponse.json(
          { error: "File too large. Maximum size is 10MB." },
          { status: 400 }
        );
      }
    }
  }

  if (!extractedText && Object.keys(metadata).length === 0) {
    return NextResponse.json(
      {
        error:
          "Please provide certificate text or metadata for analysis",
      },
      { status: 400 }
    );
  }

  const result = analyzeCertificate({
    extractedText,
    metadata,
  });

  return NextResponse.json(result);
}
