import { NextResponse } from "next/server";

import { getSettings, upsertSettings } from "@/lib/data-store";

export async function GET() {
  const settings = await getSettings();
  return NextResponse.json(settings);
}

export async function PUT(request: Request) {
  const body = await request.json();
  const settings = await upsertSettings(body);
  return NextResponse.json(settings);
}
