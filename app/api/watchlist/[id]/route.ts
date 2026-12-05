import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

const ALLOWED_STATUSES = ["planned", "watching", "watched"] as const;

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const showId = Number(id);
    const body = await req.json();

    if (!Number.isInteger(showId) || !ALLOWED_STATUSES.includes(body.status)) {
      return NextResponse.json(
        { error: "Valid showId and status are required" },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      "UPDATE watchlist SET status = $1 WHERE show_id = $2 RETURNING *",
      [body.status, showId]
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

    if (!Number.isInteger(showId)) {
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