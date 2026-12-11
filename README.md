# Taste Haven (Next.js 14 + Neon + Cloudinary + Vercel)

1. `npm install`
2. Copy `.env.example` to `.env.local`, replace every placeholder with your own credentials, and keep `.env.local` out of Git. Next.js reads `.env.local` automatically; `.env.example` is only a tracked template and is not loaded by the app.
3. Run `npm run migrate -- --name init` (uses `DIRECT_URL`), then `npm run seed`.
4. `npm run dev`. Admin login: tap the small dot at the top-right of the storefront (or go to /admin/login).

## Deploy on Vercel
- Import the repository into Vercel and add each required variable from `.env.example` under Project Settings > Environment Variables. Enter real values there; Vercel does not read `.env.example` as a secret source.
- Set `NEXTAUTH_URL` to your deployed HTTPS origin and `MPESA_CALLBACK_URL` to `https://<your-domain>/api/mpesa/callback`. Use production Daraja credentials and `MPESA_ENVIRONMENT=production` only when ready for live payments.
- Run `npm run migrate:deploy` once from a trusted computer with `.env.local` configured for Neon, then deploy. Seed the admin once with strong `ADMIN_EMAIL` / `ADMIN_PASSWORD` values.
- Rotate any credentials that were previously committed or shared, including database, NextAuth, Cloudinary, M-Pesa, and admin credentials. Update Vercel variables with the replacement values before deploying.
- Rate limiting is in-memory (per serverless instance). For stronger protection use Upstash Redis.

## Brand assets
- Dark logo `public/logo.png` (storefront) · light logo `public/logo-light.png` (admin login)
- Favicon `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (white badge on black)
