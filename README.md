# Taste Haven (Next.js 14 + Neon + Cloudinary + Vercel)

1. `npm install`
2. Create `.env.local` locally with your Neon, NextAuth, Cloudinary, and M-Pesa settings. Keep it out of Git; Next.js reads `.env.local` automatically. Environment files are intentionally not stored in this repository.
3. Run `npm run migrate:deploy` to apply the checked-in Prisma migration through `DIRECT_URL`, then run `npm run seed` once to add the initial admin and products.
4. `npm run dev`. Admin login: tap the small dot at the top-right of the storefront (or go to /admin/login).

## Deploy on Vercel
- Import the repository into Vercel and set these variables under Project Settings > Environment Variables: `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `MPESA_ENVIRONMENT`, `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_PASSKEY`, `MPESA_SHORTCODE`, `MPESA_TRANSACTION_TYPE`, and `MPESA_CALLBACK_URL`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` locally when running the one-time seed command.
- Set `NEXTAUTH_URL` to your deployed HTTPS origin and `MPESA_CALLBACK_URL` to `https://<your-domain>/api/mpesa/callback`. Use production Daraja credentials and `MPESA_ENVIRONMENT=production` only when ready for live payments.
- Run `npm run migrate:deploy` once from a trusted computer with `.env.local` configured for Neon, then deploy. Seed the admin once with strong `ADMIN_EMAIL` / `ADMIN_PASSWORD` values.
- Rotate any credentials that were previously committed or shared, including database, NextAuth, Cloudinary, M-Pesa, and admin credentials. Update Vercel variables with the replacement values before deploying.
- Rate limiting is in-memory (per serverless instance). For stronger protection use Upstash Redis.

## Brand assets
- Dark logo `public/logo.png` (storefront) · light logo `public/logo-light.png` (admin login)
- Favicon `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (white badge on black)
