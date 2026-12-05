import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

const ALLOWED_STATUSES = ["planned", "watching", "watched"] as const;

export async function GET() {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM watchlist ORDER BY created_at DESC"
    );
    return NextResponse.json({ items: rows }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to load watchlist" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const showId = Number(body.showId);
    const title = String(body.title ?? "").trim();
    const poster = String(body.poster ?? "");
    const rating = Number(body.rating ?? 0);
    const status = body.status ?? "planned";

    if (!Number.isInteger(showId) || showId <= 0 || !title) {
      return NextResponse.json(
        { error: "Valid showId and title are required" },
        { status: 400 }
      );
    }

    if (!ALLOWED_STATUSES.includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const { rows } = await pool.query(
      `INSERT INTO watchlist (show_id, title, poster, rating, status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [showId, title, poster, Number.isFinite(rating) ? rating : 0, status]
    );

    return NextResponse.json({ item: rows[0] }, { status: 201 });
  } catch (err: unknown) {
    const pgErr = err as { code?: string };
    if (pgErr.code === "23505") {
      return NextResponse.json(
        { error: "Already in watchlist" },
        { status: 409 }
      );
    }
    console.error(err);
    return NextResponse.json(
      { error: "Failed to add to watchlist" },
      { status: 500 }
    );
  }
}