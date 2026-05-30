import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { writeFile, mkdir } from "fs/promises";
import path from "path";
import { FileAttachment } from "@/types/content";

export async function POST(request: Request) {
  const formData = await request.formData();
  const files = formData.getAll("files") as File[];

  if (files.length === 0) {
    return NextResponse.json(
      { error: "No files provided" },
      { status: 400 }
    );
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadDir, { recursive: true });

  const attachments: FileAttachment[] = [];

  for (const file of files) {
    const id = uuidv4();
    const ext = path.extname(file.name) || "";
    const filename = `${id}${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    await writeFile(path.join(uploadDir, filename), buffer);

    attachments.push({
      id,
      name: file.name,
      type: file.type || "application/octet-stream",
      size: file.size,
      url: `/uploads/${filename}`,
      uploadedAt: new Date().toISOString(),
    });
  }

  return NextResponse.json(
    { attachments, message: `${attachments.length} file(s) uploaded` },
    { status: 201 }
  );
}
