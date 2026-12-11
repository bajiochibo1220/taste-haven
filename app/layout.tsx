import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const serif = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans" });

// Favicon comes from app/icon.png, app/apple-icon.png and app/favicon.ico automatically.
export const metadata: Metadata = {
  title: "Taste Haven | Bites & Food",
  description: "Catering, cakes and pastries in Nairobi. Order online and pay with M-Pesa.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} font-sans`}>{children}</body>
    </html>
  );
}
