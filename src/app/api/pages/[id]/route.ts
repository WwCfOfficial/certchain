import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getPage, updatePage, deletePage } from "@/lib/content-store";
import { ContentSection, UpdatePageRequest } from "@/types/content";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const page = getPage(id);
  if (!page) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }
  return NextResponse.json({ page });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body: UpdatePageRequest = await request.json();

  const existing = getPage(id);
  if (!existing) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }

  const updates: Record<string, unknown> = {};
  if (body.title !== undefined) updates.title = body.title;
  if (body.description !== undefined) updates.description = body.description;
  if (body.attachments !== undefined) updates.attachments = body.attachments;
  if (body.sections !== undefined) {
    updates.sections = body.sections.map((s, i) => ({
      ...s,
      id: (s as ContentSection & { id?: string }).id || uuidv4(),
      order: s.order ?? i,
      collapsed: s.collapsed ?? false,
      attachments: s.attachments ?? [],
    }));
  }

  const updated = updatePage(id, updates);
  return NextResponse.json({ page: updated, message: "Page updated" });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = deletePage(id);
  if (!deleted) {
    return NextResponse.json({ error: "Page not found" }, { status: 404 });
  }
  return NextResponse.json({ message: "Page deleted" });
}
