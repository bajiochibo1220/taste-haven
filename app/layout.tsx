import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

// Favicon comes from app/icon.png, app/apple-icon.png and app/favicon.ico automatically.
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXTAUTH_URL?.trim() || "https://taste-haven-kappa.vercel.app"),
  title: {
    default: "Taste Haven | Bites & Food",
    template: "%s | Taste Haven",
  },
  description: "Catering, cakes and pastries in Nairobi. Browse the Taste Haven menu, enquire about catering, and order online with M-Pesa.",
  keywords: ["Taste Haven", "Nairobi bakery", "cakes Nairobi", "pastries Nairobi", "catering Nairobi", "M-Pesa food orders"],
  openGraph: {
    type: "website",
    siteName: "Taste Haven",
    title: "Taste Haven | Bites & Food",
    description: "Fresh bakes and generous Kenyan favourites in Nairobi.",
    images: [{ url: "/images/catering/samosa-platter.jpg", width: 1200, height: 630, alt: "Taste Haven catering platter" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taste Haven | Bites & Food",
    description: "Fresh bakes and generous Kenyan favourites in Nairobi.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("tastehaven-theme");if(t!=="light"&&t!=="dark"){t=window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme="dark"}})();`,
          }}
        />
      </head>
      <body className={`${serif.variable} ${sans.variable} font-sans`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Taste Haven Bites & Food",
              description: "Cakes, pastries, Kenyan favourites and catering in Nairobi.",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Nairobi",
                addressCountry: "KE",
              },
              servesCuisine: ["Kenyan", "Bakery", "Catering"],
              acceptsReservations: true,
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
