import { AIDetectionResult, AICheck } from "@/types/certificate";

interface ImageAnalysisInput {
  imageBuffer?: Buffer;
  imageBase64?: string;
  extractedText?: string;
  metadata?: Record<string, string>;
}

function checkOCRConsistency(text: string): AICheck {
  const issues: string[] = [];
  let confidence = 0.95;

  const datePatterns = [
    /\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/,
    /\w+ \d{1,2},? \d{4}/,
    /\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2}/,
  ];
  const hasDate = datePatterns.some((p) => p.test(text));
  if (!hasDate) {
    issues.push("No recognizable date format found");
    confidence -= 0.15;
  }

  const certKeywords = [
    "certificate",
    "certify",
    "awarded",
    "completion",
    "achievement",
    "hereby",
    "recognition",
    "presented",
    "conferred",
  ];
  const keywordCount = certKeywords.filter((k) =>
    text.toLowerCase().includes(k)
  ).length;
  if (keywordCount === 0) {
    issues.push("No standard certificate keywords detected");
    confidence -= 0.2;
  } else if (keywordCount < 2) {
    issues.push("Few certificate keywords found");
    confidence -= 0.05;
  }

  const gibberishPattern = /[^\w\s,.;:!?'"()\-\/]{3,}/;
  if (gibberishPattern.test(text)) {
    issues.push("Suspicious character sequences detected (possible OCR artifacts from editing)");
    confidence -= 0.25;
  }

  const hasName = /[A-Z][a-z]+ [A-Z][a-z]+/.test(text);
  if (!hasName) {
    issues.push("No properly formatted name detected");
    confidence -= 0.1;
  }

  confidence = Math.max(0, Math.min(1, confidence));

  return {
    name: "OCR Text Consistency",
    passed: confidence >= 0.6,
    confidence,
    details:
      issues.length > 0
        ? `Issues found: ${issues.join("; ")}`
        : "Text content is consistent with a genuine certificate",
  };
}

function checkSignaturePresence(text: string): AICheck {
  const signatureIndicators = [
    "signature",
    "signed",
    "authorized",
    "director",
    "dean",
    "president",
    "registrar",
    "chancellor",
    "principal",
    "head",
    "chair",
  ];

  const found = signatureIndicators.filter((s) =>
    text.toLowerCase().includes(s)
  );
  const confidence = Math.min(1, 0.5 + found.length * 0.15);
  const passed = found.length >= 1;

  return {
    name: "Signature Validation",
    passed,
    confidence,
    details: passed
      ? `Signature indicators found: ${found.join(", ")}`
      : "No signature authority indicators detected - possible unsigned or forged document",
  };
}

function checkFontConsistency(metadata: Record<string, string>): AICheck {
  let confidence = 0.85;
  const issues: string[] = [];

  if (metadata.fontCount) {
    const fontCount = parseInt(metadata.fontCount);
    if (fontCount > 8) {
      issues.push(
        `Unusually high number of fonts detected (${fontCount}) - possible text insertion`
      );
      confidence -= 0.3;
    }
  }

  if (metadata.hasEmbeddedFonts === "false") {
    issues.push("No embedded fonts - common in edited documents");
    confidence -= 0.15;
  }

  if (metadata.textLayerCount) {
    const layerCount = parseInt(metadata.textLayerCount);
    if (layerCount > 3) {
      issues.push(
        `Multiple text layers detected (${layerCount}) - possible overlay editing`
      );
      confidence -= 0.25;
    }
  }

  confidence = Math.max(0, Math.min(1, confidence));

  return {
    name: "Font Mismatch Detection",
    passed: confidence >= 0.6,
    confidence,
    details:
      issues.length > 0
        ? `Concerns: ${issues.join("; ")}`
        : "Font usage is consistent throughout the document",
  };
}

function checkImageTampering(metadata: Record<string, string>): AICheck {
  let confidence = 0.9;
  const issues: string[] = [];

  if (metadata.software) {
    const editingSoftware = [
      "photoshop",
      "gimp",
      "paint",
      "canva",
      "pixlr",
      "affinity",
    ];
    const sw = metadata.software.toLowerCase();
    if (editingSoftware.some((e) => sw.includes(e))) {
      issues.push(
        `Created/modified with image editing software: ${metadata.software}`
      );
      confidence -= 0.2;
    }
  }

  if (metadata.modifyDate && metadata.createDate) {
    const created = new Date(metadata.createDate).getTime();
    const modified = new Date(metadata.modifyDate).getTime();
    if (modified - created > 86400000) {
      issues.push("Document was modified significantly after creation");
      confidence -= 0.15;
    }
  }

  if (metadata.compressionArtifacts === "high") {
    issues.push(
      "High compression artifacts detected - possible re-saving after editing"
    );
    confidence -= 0.2;
  }

  if (metadata.resolution) {
    const dpi = parseInt(metadata.resolution);
    if (dpi < 72) {
      issues.push(
        `Very low resolution (${dpi} DPI) - possible screenshot or scan of edited copy`
      );
      confidence -= 0.15;
    }
  }

  if (metadata.hasAlphaChannel === "true") {
    issues.push(
      "Alpha channel present - unusual for scanned certificates"
    );
    confidence -= 0.1;
  }

  confidence = Math.max(0, Math.min(1, confidence));

  return {
    name: "Image Tampering Detection",
    passed: confidence >= 0.6,
    confidence,
    details:
      issues.length > 0
        ? `Warnings: ${issues.join("; ")}`
        : "No signs of image tampering detected",
  };
}

function checkBlockchainVerification(
  metadata: Record<string, string>
): AICheck {
  const hasHash = !!metadata.contentHash;
  const hashValid = metadata.hashValid === "true";
  const onChain = metadata.onChain === "true";

  let confidence = 0.5;
  const details: string[] = [];

  if (hasHash && hashValid && onChain) {
    confidence = 1.0;
    details.push("Certificate hash verified on blockchain");
  } else if (hasHash && hashValid) {
    confidence = 0.8;
    details.push("Valid content hash but not found on blockchain");
  } else if (hasHash) {
    confidence = 0.3;
    details.push("Content hash present but does not match certificate data");
  } else {
    confidence = 0.5;
    details.push(
      "No blockchain verification available - certificate may still be valid"
    );
  }

  return {
    name: "Blockchain Verification",
    passed: confidence >= 0.7,
    confidence,
    details: details.join("; "),
  };
}

export function analyzeCertificate(input: ImageAnalysisInput): AIDetectionResult {
  const checks: AICheck[] = [];

  if (input.extractedText) {
    checks.push(checkOCRConsistency(input.extractedText));
    checks.push(checkSignaturePresence(input.extractedText));
  }

  const metadata = input.metadata || {};
  checks.push(checkFontConsistency(metadata));
  checks.push(checkImageTampering(metadata));
  checks.push(checkBlockchainVerification(metadata));

  const avgConfidence =
    checks.reduce((sum, c) => sum + c.confidence, 0) / checks.length;
  const allPassed = checks.every((c) => c.passed);
  const failedChecks = checks.filter((c) => !c.passed);

  let summary: string;
  if (allPassed && avgConfidence >= 0.8) {
    summary =
      "Certificate appears authentic. All verification checks passed with high confidence.";
  } else if (avgConfidence >= 0.6) {
    summary = `Certificate has some concerns. ${failedChecks.length} check(s) flagged: ${failedChecks.map((c) => c.name).join(", ")}. Manual review recommended.`;
  } else {
    summary = `Certificate likely fraudulent. Multiple verification checks failed: ${failedChecks.map((c) => c.name).join(", ")}. Do not accept without manual verification.`;
  }

  return {
    isAuthentic: allPassed && avgConfidence >= 0.7,
    confidenceScore: Math.round(avgConfidence * 100) / 100,
    checks,
    summary,
  };
}
