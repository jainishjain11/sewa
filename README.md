# SEWA

**Trusted help. Right at home.**

SEWA is a portfolio-grade home-help marketplace prototype connecting households with verified babysitters, elder-care providers, cooks, and house helpers.

## Technology

- Next.js App Router and React
- TypeScript, Tailwind CSS, and Zod
- Prisma ORM with MySQL
- bcrypt password hashing and signed HTTP-only sessions

## Run locally

1. Create a MySQL database named `sewa` and copy `.env.example` to `.env`.
2. Run `npm install`.
3. Run `npx prisma generate`, `npx prisma migrate dev --name init`, and `npm run db:seed`.
4. Run `npm run dev` and open `http://localhost:3000`.

## Demo accounts

- Admin: `admin@sewa.local` / `ChangeMe123!`
- Workers: `worker1@sewa.local` through `worker8@sewa.local` / `ChangeMe123!`

The seed uses fictional data only. No real identity documents, payment credentials, bank details, or UPI credentials are collected.

## Implemented functionality

### Phase 1

- SEWA public homepage, services, worker listings, and verified profiles
- Prisma models for users, workers, services, availability, bookings, complaints, and verification records
- Role-aware authentication foundation and demo seed data

### Phase 2 booking foundation

- Booking lifecycle statuses and server-side transition rules
- Authenticated booking creation and status APIs
- Server-side price calculation and booking conflict checks
- Booking activity timeline records
- In-app notification listing and read operations
- Cancellation metadata and rescheduling/cancellation request models
- Customer/worker booking dashboard

### Phase 3 simulated finance

Phase 3 adds internal-only simulated payment records, deterministic success/failure/cancel outcomes, backend commission calculation, worker earnings, payout requests, financial ledger entries, and customer payment history. Supported demo methods are UPI, card, net banking, and pay later. No gateway, bank details, credentials, or real-money transfer is used. Every transaction is labelled as a demo.

Authenticated customers can test a payment with `POST /api/payments`:

```json
{"bookingId":"BOOKING_ID","method":"UPI","outcome":"SUCCESSFUL"}
```

Workers can request a simulated payout with `POST /api/payouts`:

```json
{"amount":270}
```

### Phase 4 trust and communication foundation

- Completed-booking review submission with 1–5 category ratings
- One-review-per-booking database protection
- Worker review responses with worker ownership checks
- Review reporting with moderation reasons
- Booking-linked customer/worker conversations
- Participant-only message access and message-length validation
- In-app notifications for new reviews, responses, and messages
- Review, response, report, conversation, message, and moderation-ready Prisma models

Review and messaging routes:

- `GET/POST /api/reviews`
- `POST /api/reviews/:id/response`
- `POST /api/reviews/:id/report`
- `GET/POST /api/conversations`

All communication is internal to SEWA. No WhatsApp, SMS, email, voice, video, or external communication provider is integrated.

## Useful commands

```bash
npm run dev
npm run typecheck
npm run db:generate
npm run db:migrate
npm run db:seed
npm run build
npx prisma validate
```

The TypeScript configuration uses the `@/*` alias without the deprecated `baseUrl` and `esModuleInterop` options. `npm run typecheck` should complete without errors after dependencies are installed.

## Known limitations

Remaining production-oriented work includes recurring availability rules, precise time-range overlap checks, automated pending-booking expiry, complete rescheduling and refund workflows, admin payout approvals, downloadable PDF receipts, reconciliation UI, review moderation screens, conversation UI, private object storage, and automated integration tests. Real payment gateways, real payouts, SMS/WhatsApp, and Phase 5 features are intentionally excluded.
