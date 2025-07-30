import { NextResponse } from "next/server";
import { generateMockData, normalizeData } from "@/lib/utils";

export const GET = () => {
  const rawData = generateMockData();
  const normalizedData = normalizeData(rawData);

  return NextResponse.json(normalizedData);
};