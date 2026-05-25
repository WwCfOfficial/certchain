import { NextResponse } from "next/server";
import { getCertificate } from "@/lib/certificate-store";
import { generateOpenBadge } from "@/lib/linkedin";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const certificate = getCertificate(id);

  if (!certificate) {
    return NextResponse.json(
      { error: "Certificate not found" },
      { status: 404 }
    );
  }

  const openBadge = generateOpenBadge(certificate);
  return NextResponse.json(openBadge, {
    headers: {
      "Content-Type": "application/ld+json",
    },
  });
}
