# Taste Haven (Next.js 14 + Neon + Cloudinary + Vercel)

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (Neon, Cloudinary, M-Pesa, NextAuth).
3. `npm run migrate -- --name init` (uses DIRECT_URL), then `npm run seed`.
4. `npm run dev`. Admin login: tap the small dot at the top-right of the storefront (or go to /admin/login).

## Deploy on Vercel
- Import the repo, add every variable from `.env.example` in Project Settings > Environment Variables
  (set NEXTAUTH_URL and MPESA_CALLBACK_URL to your live https URL).
- Run `npm run migrate:deploy` once from your computer (with .env.local pointing at Neon), then redeploy.
- Rate limiting is in-memory (per serverless instance). For stronger protection use Upstash Redis.

## Brand assets
- Dark logo `public/logo.png` (storefront) · light logo `public/logo-light.png` (admin login)
- Favicon `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (white badge on black)
