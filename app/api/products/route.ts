import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

import { getProducts, productInclude, slugify } from "@/lib/data-store";
import { prisma } from "@/lib/prisma";
import { publicProductsCacheTag } from "@/lib/public-cache";

export async function GET() {
  const products = await getProducts();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.name || !body.description || !body.categoryId || !body.price) {
      return NextResponse.json(
        { error: "Data produk belum lengkap. Mohon lengkapi nama, deskripsi, kategori, dan harga." },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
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
        : "Produk gagal disimpan ke database.";

    return NextResponse.json(
      { error: `Produk gagal disimpan ke TiDB. ${message}` },
      { status: 500 }
    );
  }
}
