import { NextRequest, NextResponse } from "next/server";

export const POST = async (req: NextRequest) => {
  const { selectedIds } = await req.json();
  return NextResponse.json({ success: true, selectedIds: selectedIds });
};
