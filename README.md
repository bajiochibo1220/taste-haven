# Taste Haven (Next.js 14 + Neon + Cloudinary + Vercel)

1. `npm install`
2. Create `.env.local` locally with your Neon, NextAuth, Cloudinary, and M-Pesa settings. Keep it out of Git; Next.js reads `.env.local` automatically. Environment files are intentionally not stored in this repository.
3. Run `npm run migrate:deploy` to apply the checked-in Prisma migration through `DIRECT_URL`, then run `npm run seed` once to add the initial admin and products.
4. `npm run dev`. Admin login: tap the small dot at the top-right of the storefront (or go to /admin/login).

## M-Pesa and WhatsApp readiness
- Run `npm run check:integrations` after configuring `.env.local`. It checks required Daraja settings, the chosen sandbox/production endpoint, PayBill/Till transaction type, and that the callback is a public HTTPS URL at `/api/mpesa/callback`. It never prints credential values or initiates a payment.
- Keep `MPESA_ENVIRONMENT=sandbox` and use the sandbox consumer key, consumer secret, passkey, and shortcode for sandbox testing. Use `CustomerPayBillOnline` for a PayBill integration or `CustomerBuyGoodsOnline` for a Till integration, according to the Daraja app/merchant setup.
- When Safaricom issues the live merchant credentials, replace the sandbox key, secret, passkey, shortcode, and transaction type with the values for that merchant. Set `MPESA_ENVIRONMENT=production`; retain `MPESA_CALLBACK_URL=https://<your-domain>/api/mpesa/callback` and ensure it is publicly reachable over HTTPS. Do not mix sandbox credentials with production mode or vice versa.
- The WhatsApp contact number is managed in Admin > Settings. Save it as an international number with 10–15 digits (for example, `2547...`); the footer icon links to that number and includes the configured greeting.
- A real STK prompt/payment cannot be safely verified by the local preflight. Confirm sandbox credentials and account setup in Safaricom's Daraja dashboard, then perform a deliberate test checkout with a sandbox test phone. Do not use production mode until the live shortcode, passkey, credentials, and callback are confirmed.

## Deploy on Vercel
- Import the repository into Vercel and set these variables under Project Settings > Environment Variables: `DATABASE_URL`, `DIRECT_URL`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `MPESA_ENVIRONMENT`, `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_PASSKEY`, `MPESA_SHORTCODE`, `MPESA_TRANSACTION_TYPE`, and `MPESA_CALLBACK_URL`. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` locally when running the one-time seed command.
- Set `NEXTAUTH_URL` to your deployed HTTPS origin and `MPESA_CALLBACK_URL` to `https://<your-domain>/api/mpesa/callback`. Use production Daraja credentials and `MPESA_ENVIRONMENT=production` only when ready for live payments.
- Run `npm run migrate:deploy` once from a trusted computer with `.env.local` configured for Neon, then deploy. Seed the admin once with strong `ADMIN_EMAIL` / `ADMIN_PASSWORD` values.
- Rotate any credentials that were previously committed or shared, including database, NextAuth, Cloudinary, M-Pesa, and admin credentials. Update Vercel variables with the replacement values before deploying.
- Rate limiting is in-memory (per serverless instance). For stronger protection use Upstash Redis.

## Brand assets
- Dark logo `public/logo.png` (storefront) · light logo `public/logo-light.png` (admin login)
- Favicon `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (white badge on black)
