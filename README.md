# SEWA — Trusted help. Right at home.

Phase 1 marketplace MVP built with Next.js App Router, TypeScript, Prisma and MySQL.

## Run locally

1. Create MySQL database `sewa` and copy `.env.example` to `.env`.
2. Run `npm install`, then `npx prisma generate` and `npx prisma migrate dev --name init`.
3. Run `npm run db:seed` and `npm run dev`.

Demo admin: `admin@sewa.local` / `ChangeMe123!`. Seeded workers use `worker1@sewa.local` through `worker8@sewa.local`, with the same password. The schema includes role-based users, private verification records, availability, bookings, complaints and server-side price/commission fields.

## Phase 1 notes

Phase 2 adds an advanced booking foundation: lifecycle statuses, server-side transitions, conflict checks, activity timelines, notifications, cancellation metadata, rescheduling/cancellation request models, dispute-compatible statuses, and authenticated booking APIs. Payment remains deliberately offline/unpaid. Before production, add a proper time-range overlap query, recurring availability rules, calendar UI, expiry worker/cron, reschedule and admin review screens, and private document storage.
