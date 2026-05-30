import { NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import {
  storeModule,
  getAllModules,
  updateModule,
  deleteModule,
} from "@/lib/content-store";
import { ContentModule } from "@/types/content";

export async function GET() {
  const modules = getAllModules();
  return NextResponse.json({ modules, total: modules.length });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const mod: ContentModule = {
    id: uuidv4(),
    title: body.title,
    pages: [],
    order: body.order ?? 0,
  };

  storeModule(mod);

  return NextResponse.json(
    { module: mod, message: "Module created" },
    { status: 201 }
  );
}

export async function PUT(request: Request) {
  const body = await request.json();

  if (!body.id) {
    return NextResponse.json({ error: "Module id required" }, { status: 400 });
  }

  const updated = updateModule(body.id, {
    title: body.title,
    order: body.order,
    pages: body.pages,
  });

  if (!updated) {
    return NextResponse.json({ error: "Module not found" }, { status: 404 });
  }

  return NextResponse.json({ module: updated, message: "Module updated" });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");

  if (!id) {
    return NextResponse.json({ error: "Module id required" }, { status: 400 });
  }

  const deleted = deleteModule(id);
  if (!deleted) {
    return NextResponse.json({ error: "Module not found" }, { status: 404 });
  }

  return NextResponse.json({ message: "Module deleted" });
}
