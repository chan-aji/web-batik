import { NextResponse } from "next/server";

import { getOrderInquiries } from "@/lib/data-store";

export async function GET() {
  const orders = await getOrderInquiries();
  return NextResponse.json(orders);
}
