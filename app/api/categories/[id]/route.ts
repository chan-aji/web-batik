import { NextResponse } from "next/server";

import { deleteCategory, slugify } from "@/lib/data-store";
import { prisma } from "@/lib/prisma";

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const category = await prisma.category.update({
    where: { id },
    data: {
      name: body.name,
      slug: slugify(body.slug || body.name),
      description: body.description,
      isActive: Boolean(body.isActive)
    }
  });

  return NextResponse.json(category);
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await deleteCategory(id);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Kategori belum bisa dihapus karena masih digunakan oleh produk batik." },
      { status: 409 }
    );
  }
}
