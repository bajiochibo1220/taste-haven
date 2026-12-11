import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Gallery | Taste Haven Bites & Food",
  description: "See Taste Haven bakes, Kenyan favourites and catering for gatherings across Nairobi.",
};

export const dynamic = "force-dynamic";

export default async function GalleryPage() {
  const images = await prisma.galleryImage.findMany({ where: { isVisible: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <main className="storefront public-page">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader />
      <section className="content-section public-gallery-section">
        <header className="section-heading"><div><p className="eyebrow">From our kitchen and catering tables</p><h1>Gallery</h1></div><p>Food made to look as good as it tastes, and celebrations made easier to share.</p></header>
        {images.length ? <div className="public-gallery-grid">{images.map((image) => <figure className="public-gallery-card" key={image.id}><div className="public-gallery-photo"><Image src={image.imageUrl} alt={image.altText} fill sizes="(max-width:640px) 90vw, (max-width:1000px) 45vw, 30vw" /></div>{image.caption && <figcaption>{image.caption}</figcaption>}</figure>)}</div> : <div className="empty-products"><p>We’re preparing the gallery. Please check back soon.</p></div>}
        <div className="public-page-actions"><Link className="button-primary" href="/menu">Browse the menu</Link></div>
      </section>
    </main>
  );
}