import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const showIdParam = req.nextUrl.searchParams.get("showId");

    if (showIdParam) {
      const showId = Number(showIdParam);
      if (!Number.isInteger(showId)) {
        return NextResponse.json({ error: "Invalid showId" }, { status: 400 });
      }
      const { rows } = await pool.query(
        "SELECT * FROM reviews WHERE show_id = $1 ORDER BY created_at DESC",
        [showId]
      );
      return NextResponse.json({ reviews: rows }, { status: 200 });
    }

    const { rows } = await pool.query(
      "SELECT * FROM reviews ORDER BY created_at DESC LIMIT 50"
    );
    return NextResponse.json({ reviews: rows }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to load reviews" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const showId = Number(body.showId);
    const showTitle = String(body.showTitle ?? "").trim();
    const author = String(body.author ?? "").trim();
    const rating = Number(body.rating);
    const comment = String(body.comment ?? "").trim();

    if (
      !Number.isInteger(showId) ||
      !showTitle ||
      author.length < 2 ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 10 ||
      comment.length < 5
    ) {
      return NextResponse.json(
        {
          error:
            "showId, showTitle, author (2+ chars), rating (1-10), and comment (5+ chars) are required",
        },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      `INSERT INTO reviews (show_id, show_title, author, rating, comment)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [showId, showTitle, author, rating, comment]
    );

    return NextResponse.json({ review: rows[0] }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to save review" },
      { status: 500 }
    );
  }
}