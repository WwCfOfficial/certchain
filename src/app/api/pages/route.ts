import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { storePage, getAllPages } from "@/lib/content-store";
import { ContentPage, ContentSection, CreatePageRequest } from "@/types/content";

export async function GET() {
  const pages = getAllPages();
  return NextResponse.json({ pages, total: pages.length });
}

export async function POST(request: Request) {
  const body: CreatePageRequest = await request.json();

  if (!body.title) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const id = uuidv4();
  const now = new Date().toISOString();

  const sections: ContentSection[] = (body.sections || []).map((s, i) => ({
    ...s,
    id: uuidv4(),
    order: s.order ?? i,
    collapsed: s.collapsed ?? false,
    attachments: s.attachments ?? [],
  }));

  const page: ContentPage = {
    id,
    title: body.title,
    description: body.description || "",
    sections,
    attachments: [],
    createdAt: now,
    updatedAt: now,
  };

  storePage(page);

  return NextResponse.json(
    { page, message: "Page created successfully" },
    { status: 201 }
  );
}
