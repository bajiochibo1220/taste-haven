import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import Storefront, { type StoreProduct } from "@/components/Storefront";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Menu | Taste Haven Bites & Food",
  description: "Browse Taste Haven cakes, pastries, Kenyan favourites and catering options. Add your choices to the basket and check out with M-Pesa.",
};

export default async function MenuPage() {
  const [products, settings] = await Promise.all([
    prisma.product.findMany({
      where: { isAvailable: true },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, description: true, price: true, imageUrl: true, category: true },
    }),
    getPublicSiteSettings(),
  ]);
  const mpesaMode = process.env.MPESA_ENVIRONMENT?.trim().toLowerCase() === "production" ? "production" : "sandbox";
  return <Storefront products={products as StoreProduct[]} mpesaMode={mpesaMode} settings={settings} variant="menu" />;
}