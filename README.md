# CineScope

Full-stack title discovery, watchlist, and review platform built for **ICT 2233 — Web Application Development** (Department of Information and Communication Technology, University of Sri Jayewardenepura).

- **Live App:** https://movie-master-umber.vercel.app
- **Repository:** https://github.com/Hirusha1223/MovieMaster (`main`)
- **Author:** R. Hirusha Chavikara

## Tech Stack

- **Frontend & Server:** Next.js 16.4.6 (App Router, Turbopack), React, TypeScript, Tailwind CSS, Shadcn UI
- **Catalog Data:** TVMaze Public API (`/shows/{id}`)
- **Database:** PostgreSQL (Supabase) via `node-postgres` (`pg`)
- **Deployment:** Vercel

## Features

- Browse titles and filter/sort by genre (`/`, `/movies`, `/genres`)
- Inspect show details streamed inside React `<Suspense>` (`/movies/[id]`)
- Save titles to PostgreSQL with status tracking: `planned`, `watching`, `watched`
- Create, inline-edit (`PATCH`), and delete user reviews with 1–10 ratings
- View SQL-aggregated totals, update watchlist statuses, and moderate reviews (`/admin`)

## Database Schema & Constraints

Two tables in PostgreSQL store personal state: `watchlist` and `reviews`. Domain rules are enforced in the database as well as in API handlers:

```sql
ALTER TABLE watchlist
  ADD CONSTRAINT watchlist_status_check
  CHECK (status IN ('planned', 'watching', 'watched'));

ALTER TABLE reviews
  ADD CONSTRAINT reviews_rating_check
  CHECK (rating BETWEEN 1 AND 10);