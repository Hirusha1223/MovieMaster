import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const reviewId = Number(id);

    if (!Number.isInteger(reviewId) || reviewId <= 0) {
      return NextResponse.json({ error: "Invalid review id" }, { status: 400 });
    }

    let body: { rating?: unknown; comment?: unknown };
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
    }

    const rating = Number(body.rating);
    const comment = String(body.comment ?? "").trim();

    if (
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 10 ||
      comment.length < 5
    ) {
      return NextResponse.json(
        { error: "rating (1-10) and comment (5+ chars) are required" },
        { status: 400 }
      );
    }

    const { rows } = await pool.query(
      `UPDATE reviews
       SET rating = $1, comment = $2
       WHERE id = $3
       RETURNING *`,
      [rating, comment, reviewId]
    );

    if (rows.length === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ review: rows[0] }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to update review" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const reviewId = Number(id);

    if (!Number.isInteger(reviewId) || reviewId <= 0) {
      return NextResponse.json({ error: "Invalid review id" }, { status: 400 });
    }

    const { rowCount } = await pool.query("DELETE FROM reviews WHERE id = $1", [
      reviewId,
    ]);

    if (rowCount === 0) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}