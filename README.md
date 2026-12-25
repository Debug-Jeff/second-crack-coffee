# Second Crack Coffee — Small-Batch Storefront + Live CMS

A full-stack small-batch specialty coffee storefront with a self-editable CMS admin panel, built for **Vercel + Neon Postgres + Vercel Blob** ($0/mo free tier).

## What Works Live
- **Editable Storefront CMS (`/admin`):** Store managers can add/edit coffee lots, bag weights (`250g / 500g / 1kg`), grind options (`Whole Bean / Pour-Over`), stock levels, and homepage blocks live in Postgres.
- **Real Cart & Sandbox Checkout:** Full add-to-cart, variant selection, address entry, and **Sandbox Demo Checkout** (completes a full test order with zero credit card required—or plug in Stripe test keys seamlessly).
- **Serverless Media & Storage:** Runs on PostgreSQL (Neon) and Vercel Blob for uploaded product photography.
- **Seeded Roastery Catalog:** Includes Kenyan single-origin lots (*Nyeri AA — Kamwangi Estate*, *Kiambu House Espresso*), categories, and demo admin/customer accounts (`admin@secondcrack.demo` / `SecondCrack2026!`).

## Tech Stack
Next.js (App Router) · TypeScript · Payload CMS 3 · PostgreSQL (Neon) · Vercel Blob · Tailwind CSS

## Deploy Free (Vercel + Neon Postgres + Vercel Blob)
1. Create a free PostgreSQL database on [Neon](https://neon.tech) and copy `DATABASE_URL`.
2. Import this repo on [Vercel](https://vercel.com) and add a free **Vercel Blob** store (`BLOB_READ_WRITE_TOKEN`).
3. Set environment variables:
   - `DATABASE_URL`
   - `PAYLOAD_SECRET` (`openssl rand -hex 32`)
   - `PAYLOAD_DB_PUSH=true`
   - `NEXT_PUBLIC_SERVER_URL` & `PAYLOAD_PUBLIC_SERVER_URL` (`https://your-app.vercel.app`)
   - `NEXT_PUBLIC_DEMO_MODE=true`
4. Deploy, open `/admin`, create your first user (or click **Seed Database** in the dashboard widget) to populate the Second Crack coffee catalog immediately.

## License & Stack Notes
MIT License. See [LICENSE](./LICENSE). Built on **Payload CMS 3** (Next.js 16 + PostgreSQL adapter + Vercel Blob storage), with custom storefront design, editorial `/admin` styling, Kenyan specialty coffee catalog seeding, and sandbox checkout flow.
