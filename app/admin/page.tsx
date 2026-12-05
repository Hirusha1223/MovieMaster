"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type WatchStatus = "planned" | "watching" | "watched";

interface WatchlistItem {
  id: number;
  show_id: number;
  title: string;
  rating: string;
  status: WatchStatus;
}

interface ReviewItem {
  id: number;
  show_id: number;
  show_title: string;
  author: string;
  rating: number;
  comment: string;
}

export default function AdminPage() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadAll() {
    setLoading(true);
    setError("");
    try {
      const [wlRes, revRes] = await Promise.all([
        fetch("/api/watchlist"),
        fetch("/api/reviews"),
      ]);
      if (!wlRes.ok || !revRes.ok) {
        setError("Failed to load database records.");
        return;
      }
      const wlData = await wlRes.json();
      const revData = await revRes.json();
      setWatchlist(wlData.items ?? []);
      setReviews(revData.reviews ?? []);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;

    async function loadInitialData() {
      try {
        const [wlRes, revRes] = await Promise.all([
          fetch("/api/watchlist"),
          fetch("/api/reviews"),
        ]);
        if (!wlRes.ok || !revRes.ok) {
          if (!cancelled) setError("Failed to load database records.");
          return;
        }
        const wlData = await wlRes.json();
        const revData = await revRes.json();
        if (!cancelled) {
          setWatchlist(wlData.items ?? []);
          setReviews(revData.reviews ?? []);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    void loadInitialData();

    return () => {
      cancelled = true;
    };
  }, []);

  async function updateStatus(showId: number, status: WatchStatus) {
    const res = await fetch(`/api/watchlist/${showId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      setWatchlist((prev) =>
        prev.map((item) =>
          item.show_id === showId ? { ...item, status } : item
        )
      );
    }
  }

  async function removeWatchlist(showId: number) {
    const res = await fetch(`/api/watchlist/${showId}`, { method: "DELETE" });
    if (res.ok) {
      setWatchlist((prev) => prev.filter((item) => item.show_id !== showId));
    }
  }

  async function deleteReview(reviewId: number) {
    const res = await fetch(`/api/reviews/${reviewId}`, { method: "DELETE" });
    if (res.ok) {
      setReviews((prev) => prev.filter((r) => r.id !== reviewId));
    }
  }

  return (
    <main className="container mx-auto max-w-5xl px-4 py-10 space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Admin & Watchlist Manager
          </h1>
          <p className="text-muted-foreground">
            Update saved watchlist statuses and moderate user reviews stored in
            PostgreSQL.
          </p>
        </div>
        <Button variant="outline" onClick={loadAll} disabled={loading}>
          Refresh
        </Button>
      </div>

      {error && <p className="text-sm text-destructive">{error}</p>}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Watchlist ({watchlist.length})
        </h2>

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading...</p>
        ) : watchlist.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No saved titles yet. Open any title to add it.
          </p>
        ) : (
          <div className="space-y-3">
            {watchlist.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
              >
                <div className="space-y-1">
                  <Link
                    href={`/movies/${item.show_id}`}
                    className="font-medium hover:underline"
                  >
                    {item.title}
                  </Link>
                  <div className="text-xs text-muted-foreground">
                    Show #{item.show_id} · Rating {item.rating}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateStatus(item.show_id, e.target.value as WatchStatus)
                    }
                    className="h-9 rounded-md border bg-background px-3 text-sm"
                  >
                    <option value="planned">Planned</option>
                    <option value="watching">Watching</option>
                    <option value="watched">Watched</option>
                  </select>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => removeWatchlist(item.show_id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">
          Reviews Moderation ({reviews.length})
        </h2>

        {loading ? (
          <p className="text-sm text-muted-foreground">Loading...</p>
        ) : reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">No reviews yet.</p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-wrap items-start justify-between gap-3 rounded-lg border p-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/movies/${rev.show_id}`}
                      className="font-medium hover:underline"
                    >
                      {rev.show_title}
                    </Link>
                    <Badge variant="outline">{rev.rating}/10</Badge>
                    <span className="text-xs text-muted-foreground">
                      by {rev.author}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{rev.comment}</p>
                </div>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => deleteReview(rev.id)}
                >
                  Delete
                </Button>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}