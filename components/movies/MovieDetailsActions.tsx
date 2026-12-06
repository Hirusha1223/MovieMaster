"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type WatchStatus = "planned" | "watching" | "watched";

interface Review {
  id: number;
  show_id: number;
  show_title: string;
  author: string;
  rating: number;
  comment: string;
  created_at: string;
}

interface Props {
  showId: number;
  title: string;
  poster: string;
  rating: number;
}

export default function MovieDetailsActions({
  showId,
  title,
  poster,
  rating,
}: Props) {
  const [inWatchlist, setInWatchlist] = useState(false);
  const [status, setStatus] = useState<WatchStatus>("planned");
  const [watchlistBusy, setWatchlistBusy] = useState(false);
  const [watchlistMsg, setWatchlistMsg] = useState("");

  const [reviews, setReviews] = useState<Review[]>([]);
  const [author, setAuthor] = useState("");
  const [reviewRating, setReviewRating] = useState(8);
  const [comment, setComment] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const [reviewError, setReviewError] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editRating, setEditRating] = useState(8);
  const [editComment, setEditComment] = useState("");
  const [editBusy, setEditBusy] = useState(false);
  const [editError, setEditError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      const [wlRes, revRes] = await Promise.all([
        fetch("/api/watchlist"),
        fetch(`/api/reviews?showId=${showId}`),
      ]);

      if (!active) return;

      if (wlRes.ok) {
        const wlData = await wlRes.json();
        const found = (wlData.items ?? []).find(
          (item: { show_id: number; status: WatchStatus }) =>
            item.show_id === showId
        );
        if (found) {
          setInWatchlist(true);
          setStatus(found.status);
        }
      }

      if (revRes.ok) {
        const revData = await revRes.json();
        setReviews(revData.reviews ?? []);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [showId]);

  async function handleAddWatchlist() {
    setWatchlistBusy(true);
    setWatchlistMsg("");
    try {
      const res = await fetch("/api/watchlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ showId, title, poster, rating, status }),
      });
      if (res.ok || res.status === 409) {
        setInWatchlist(true);
        setWatchlistMsg("Saved to watchlist.");
      } else {
        const data = await res.json();
        setWatchlistMsg(data.error ?? "Failed to save.");
      }
    } finally {
      setWatchlistBusy(false);
    }
  }

  async function handleStatusChange(nextStatus: WatchStatus) {
    setStatus(nextStatus);
    if (!inWatchlist) return;

    setWatchlistBusy(true);
    setWatchlistMsg("");
    try {
      const res = await fetch(`/api/watchlist/${showId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      setWatchlistMsg(res.ok ? "Status updated." : "Failed to update status.");
    } finally {
      setWatchlistBusy(false);
    }
  }

  async function handleRemoveWatchlist() {
    setWatchlistBusy(true);
    setWatchlistMsg("");
    try {
      const res = await fetch(`/api/watchlist/${showId}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setInWatchlist(false);
        setStatus("planned");
        setWatchlistMsg("Removed from watchlist.");
      }
    } finally {
      setWatchlistBusy(false);
    }
  }

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    setReviewError("");
    setReviewBusy(true);

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          showId,
          showTitle: title,
          author,
          rating: reviewRating,
          comment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setReviewError(data.error ?? "Could not submit review.");
        return;
      }

      setReviews((prev) => [data.review, ...prev]);
      setAuthor("");
      setReviewRating(8);
      setComment("");
    } finally {
      setReviewBusy(false);
    }
  }

  function startEdit(rev: Review) {
    setEditingId(rev.id);
    setEditRating(rev.rating);
    setEditComment(rev.comment);
    setEditError("");
  }

  async function saveEdit(reviewId: number) {
    setEditBusy(true);
    setEditError("");
    try {
      const res = await fetch(`/api/reviews/${reviewId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating: editRating, comment: editComment }),
      });
      const data = await res.json();
      if (!res.ok) {
        setEditError(data.error ?? "Could not update review.");
        return;
      }
      setReviews((prev) =>
        prev.map((r) => (r.id === reviewId ? data.review : r))
      );
      setEditingId(null);
    } finally {
      setEditBusy(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="rounded-lg border p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Watchlist</h2>
          {inWatchlist && <Badge variant="secondary">{status}</Badge>}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={status}
            onChange={(e) => handleStatusChange(e.target.value as WatchStatus)}
            disabled={watchlistBusy}
            className="h-9 rounded-md border bg-background px-3 text-sm"
          >
            <option value="planned">Planned</option>
            <option value="watching">Watching</option>
            <option value="watched">Watched</option>
          </select>

          {!inWatchlist ? (
            <Button onClick={handleAddWatchlist} disabled={watchlistBusy}>
              Add to Watchlist
            </Button>
          ) : (
            <Button
              variant="destructive"
              onClick={handleRemoveWatchlist}
              disabled={watchlistBusy}
            >
              Remove from Watchlist
            </Button>
          )}

          {watchlistMsg && (
            <span className="text-sm text-muted-foreground">
              {watchlistMsg}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-semibold">
          User Reviews ({reviews.length})
        </h2>

        <form
          onSubmit={handleReviewSubmit}
          className="rounded-lg border p-5 space-y-4"
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="author">
                Your Name
              </label>
              <input
                id="author"
                type="text"
                required
                minLength={2}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Hirusha"
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium" htmlFor="rating">
                Rating (1–10)
              </label>
              <input
                id="rating"
                type="number"
                required
                min={1}
                max={10}
                value={reviewRating}
                onChange={(e) => setReviewRating(Number(e.target.value))}
                className="w-full rounded-md border bg-background px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium" htmlFor="comment">
              Review
            </label>
            <textarea
              id="comment"
              required
              minLength={5}
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write at least 5 characters..."
              className="w-full rounded-md border bg-background px-3 py-2 text-sm"
            />
          </div>

          {reviewError && (
            <p className="text-sm text-destructive">{reviewError}</p>
          )}

          <Button type="submit" disabled={reviewBusy}>
            {reviewBusy ? "Saving..." : "Post Review"}
          </Button>
        </form>

        {reviews.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            No reviews yet. Add the first one.
          </p>
        ) : (
          <div className="space-y-3">
            {reviews.map((rev) => (
              <div key={rev.id} className="rounded-lg border p-4 space-y-2">
                {editingId === rev.id ? (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{rev.author}</span>
                      <input
                        type="number"
                        min={1}
                        max={10}
                        value={editRating}
                        onChange={(e) => setEditRating(Number(e.target.value))}
                        className="w-20 rounded-md border bg-background px-2 py-1 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={editComment}
                      onChange={(e) => setEditComment(e.target.value)}
                      className="w-full rounded-md border bg-background px-3 py-2 text-sm"
                    />
                    {editError && (
                      <p className="text-sm text-destructive">{editError}</p>
                    )}
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        disabled={editBusy}
                        onClick={() => saveEdit(rev.id)}
                      >
                        {editBusy ? "Saving..." : "Save"}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={editBusy}
                        onClick={() => setEditingId(null)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium">{rev.author}</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline">{rev.rating}/10</Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => startEdit(rev)}
                        >
                          Edit
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {rev.comment}
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}