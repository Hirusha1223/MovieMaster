import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

const ALLOWED_STATUSES = ["planned", "watching", "watched"] as const;
type WatchStatus = (typeof ALLOWED_STATUSES)[number];

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const showId = Number(id);

    if (!Number.isInteger(showId) || showId <= 0) {
      return NextResponse.json({ error: "Invalid showId" }, { status: 400 });
    }

    let body: Record<string, unknown>;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const nextStatus = String(body.status ?? "");
    if (!ALLOWED_STATUSES.includes(nextStatus as WatchStatus)) {
      return NextResponse.json(
        { error: "Valid status is required" },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      "UPDATE watchlist SET status = $1 WHERE show_id = $2 RETURNING *",
      [nextStatus, showId]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ item: rows[0] }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update" }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const showId = Number(id);

    if (!Number.isInteger(showId) || showId <= 0) {
      return NextResponse.json({ error: "Invalid id" }, { status: 400 });
    }

    const { rowCount } = await pool.query(
      "DELETE FROM watchlist WHERE show_id = $1",
      [showId]
    );

    if (rowCount === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}