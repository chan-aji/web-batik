import { NextResponse } from "next/server";

import { getCategories, slugify } from "@/lib/data-store";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const categories = await getCategories();
  return NextResponse.json(categories);
}

export async function POST(request: Request) {
  const body = await request.json();
  const category = await prisma.category.create({
    data: {
      name: body.name,
      slug: slugify(body.slug || body.name),
      description: body.description,
      isActive: Boolean(body.isActive)
    }
  });

  return NextResponse.json(category);
}
