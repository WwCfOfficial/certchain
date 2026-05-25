import { NextResponse } from "next/server";
import { getCertificate } from "@/lib/certificate-store";
import {
  generateLinkedInShareUrl,
  generateLinkedInPostUrl,
  generateLinkedInBadge,
  generateOpenBadge,
} from "@/lib/linkedin";

export async function POST(request: Request) {
  const body = await request.json();
  const { certificateId, action } = body;

  if (!certificateId) {
    return NextResponse.json(
      { error: "Certificate ID is required" },
      { status: 400 }
    );
  }

  const certificate = getCertificate(certificateId);
  if (!certificate) {
    return NextResponse.json(
      { error: "Certificate not found" },
      { status: 404 }
    );
  }

  switch (action) {
    case "add-credential": {
      const shareUrl = generateLinkedInShareUrl(certificate);
      return NextResponse.json({ url: shareUrl, type: "add-credential" });
    }
    case "share-post": {
      const postUrl = generateLinkedInPostUrl(certificate);
      return NextResponse.json({ url: postUrl, type: "share-post" });
    }
    case "badge": {
      const badge = generateLinkedInBadge(certificate);
      return NextResponse.json({ badge });
    }
    case "open-badge": {
      const openBadge = generateOpenBadge(certificate);
      return NextResponse.json(openBadge);
    }
    default: {
      const shareUrl = generateLinkedInShareUrl(certificate);
      const postUrl = generateLinkedInPostUrl(certificate);
      const badge = generateLinkedInBadge(certificate);
      return NextResponse.json({
        addCredentialUrl: shareUrl,
        sharePostUrl: postUrl,
        badge,
      });
    }
  }
}
