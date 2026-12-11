import { prisma } from "@/lib/prisma";
import Storefront, { type StoreProduct } from "@/components/Storefront";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({
    where: { isAvailable: true },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, description: true, price: true, imageUrl: true, category: true },
  });
  return <Storefront products={products as StoreProduct[]} />;
}
