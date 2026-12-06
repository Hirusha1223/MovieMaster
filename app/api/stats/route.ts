import { NextResponse } from "next/server";
import { connection } from "next/server";
import { pool } from "@/lib/db";

export async function GET() {
  await connection();
  try {
    const wlResult = await pool.query(`
      SELECT
        COUNT(*)::int AS total,
        COUNT(*) FILTER (WHERE status = 'planned')::int AS planned,
        COUNT(*) FILTER (WHERE status = 'watching')::int AS watching,
        COUNT(*) FILTER (WHERE status = 'watched')::int AS watched
      FROM watchlist
    `);

    const revResult = await pool.query(`
      SELECT
        COUNT(*)::int AS total,
        COALESCE(ROUND(AVG(rating)::numeric, 1), 0)::float AS avg_rating
      FROM reviews
    `);

    return NextResponse.json(
      {
        watchlist: wlResult.rows[0],
        reviews: revResult.rows[0],
      },
      { status: 200 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Failed to load stats" },
      { status: 500 }
    );
  }
}