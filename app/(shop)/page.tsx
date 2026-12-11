import { prisma } from "@/lib/prisma";
import Storefront, { type StoreProduct } from "@/components/Storefront";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [products, settings] = await Promise.all([
    prisma.product.findMany({
      where: { isAvailable: true },
      orderBy: { createdAt: "asc" },
      select: { id: true, name: true, description: true, price: true, imageUrl: true, category: true },
    }),
    getPublicSiteSettings(),
  ]);
  const mpesaMode = process.env.MPESA_ENVIRONMENT?.trim().toLowerCase() === "production" ? "production" : "sandbox";
  return <Storefront products={products as StoreProduct[]} mpesaMode={mpesaMode} settings={settings} />;
}
