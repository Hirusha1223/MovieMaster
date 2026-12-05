import { NextResponse } from "next/server";
import { MOVIES_DATA } from "@/lib/data";

export async function GET() {
  return NextResponse.json(
    { movies: MOVIES_DATA, total: MOVIES_DATA.length },
    { status: 200 }
  );
}