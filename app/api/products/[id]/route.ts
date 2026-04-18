import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { deleteProduct, getProductById, productInclude, slugify } from "@/lib/data-store";
import { prisma } from "@/lib/prisma";
import { publicProductsCacheTag } from "@/lib/public-cache";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);

  if (!product) {
    return NextResponse.json({ error: "Produk tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json(product);
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();

    await prisma.productImage.deleteMany({ where: { productId: id } });

    const product = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        slug: slugify(body.slug || body.name),
        description: body.description,
        price: Number(body.price),
        stock: body.stock,
        motif: body.motif,
        color: body.color,
        isFeatured: Boolean(body.isFeatured),
        isActive: Boolean(body.isActive),
        categoryId: body.categoryId,
        images: {
          create: (body.images || []).map((url: string) => ({ url }))
        }
      },
      include: productInclude
    });

    revalidateTag(publicProductsCacheTag);

    return NextResponse.json(product);
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Produk gagal diperbarui.";

    return NextResponse.json(
      { error: `Produk gagal diperbarui di TiDB. ${message}` },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await deleteProduct(id);
  revalidateTag(publicProductsCacheTag);
  return NextResponse.json({ ok: true });
}
