import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";
import EnquiryButton from "@/components/EnquiryButton";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "About Taste Haven | Bites & Food",
  description: "Meet Taste Haven, a Nairobi food and catering business bringing people together with freshly prepared bakes and generous Kenyan flavours.",
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const settings = await getPublicSiteSettings();
  const highlights = settings.aboutHighlights.split("\n").map((item) => item.trim()).filter(Boolean);
  return (
    <main className="storefront public-page">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader />
      <section className="content-section story-section public-story">
        <div className="story-copy"><p className="eyebrow">Our story</p><h1>{settings.aboutHeading}</h1><p>{settings.aboutDescription}</p><div className="story-points">{highlights.map((item) => <div className="story-point" key={item}><span aria-hidden="true">✓</span>{item}</div>)}</div><div className="public-page-actions"><Link className="button-outline public-dark-button" href="/menu">Explore our menu</Link><EnquiryButton message="Hello Taste Haven, I’d like to know more about your catering." >Ask about catering</EnquiryButton></div></div>
        <div className="brand-card-image"><Image src={settings.aboutImageUrl} alt="Taste Haven food and catering" fill sizes="(max-width:640px) 100vw, 48vw" priority /></div>
      </section>
    </main>
  );
}