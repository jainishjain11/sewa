# SEWA — Trusted help. Right at home.

Phase 1 marketplace MVP built with Next.js App Router, TypeScript, Prisma and MySQL.

## Run locally

1. Create MySQL database `sewa` and copy `.env.example` to `.env`.
2. Run `npm install`, then `npx prisma generate` and `npx prisma migrate dev --name init`.
3. Run `npm run db:seed` and `npm run dev`.

Demo admin: `admin@sewa.local` / `ChangeMe123!`. Seeded workers use `worker1@sewa.local` through `worker8@sewa.local`, with the same password. The schema includes role-based users, private verification records, availability, bookings, complaints and server-side price/commission fields.

## Phase 1 notes

The public discovery experience, Prisma schema, secure password hashing, signed HTTP-only sessions, admin seed and verified-worker visibility are included. Payment is deliberately offline/unpaid. Private document storage is represented by a non-public path field and should be wired to private object storage before production. Booking and dashboard APIs are the next implementation slice for full workflow completion.
