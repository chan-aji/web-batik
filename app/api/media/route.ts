import { NextResponse } from "next/server";

import { getMediaAssets } from "@/lib/data-store";

export async function GET() {
  const media = await getMediaAssets();
  return NextResponse.json(media);
}
