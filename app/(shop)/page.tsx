import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({ where: { isAvailable: true }, orderBy: { createdAt: "asc" } });
  return (
    <main>
      <header className="flex items-center justify-between border-b border-stone-800 px-4 py-3">
        {/* Dark-background logo (black version from the client) */}
        <Image src="/logo.png" alt="Taste haven Bites & Food" width={150} height={55} priority />
      </header>
      <section className="bg-orange-500 px-4 py-3 text-center text-sm font-semibold uppercase tracking-wide text-white">
        Weddings · Anniversaries · Luncheons · Birthdays · Social events · Meetings
      </section>
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 p-4 md:grid-cols-3 lg:grid-cols-4">
        {products.map((p) => (
          <div key={p.id} className="overflow-hidden rounded-2xl border border-stone-800 bg-stone-900">
            <div className="relative aspect-square">
              <Image src={p.imageUrl} alt={p.name} fill sizes="(max-width:768px) 50vw, 25vw" className="object-cover" />
            </div>
            <div className="p-3">
              <h3 className="font-serif">{p.name}</h3>
              <p className="font-semibold text-orange-500">KES {p.price.toLocaleString()}</p>
            </div>
          </div>
        ))}
      </div>
      <footer className="px-4 py-8 text-center text-sm text-stone-400">
        0708 463 334 · duncanmukidanyi@gmail.com · P.O. Box 00100, Nairobi
      </footer>
    </main>
  );
}
