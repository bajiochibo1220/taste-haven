import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import StoreHeader from "@/components/StoreHeader";
import EnquiryButton from "@/components/EnquiryButton";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Contact Taste Haven | Nairobi",
  description: "Contact Taste Haven in Nairobi by phone, email, WhatsApp, or send an enquiry about food and catering.",
};

export const dynamic = "force-dynamic";

export default async function ContactPage() {
  const settings = await getPublicSiteSettings();
  const digits = settings.whatsapp.replace(/\D/g, "");
  const mapQuery = encodeURIComponent(settings.mapLocation);
  return (
    <main className="storefront public-page">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader />
      <section className="content-section contact-page-section">
        <header className="section-heading"><div><p className="eyebrow">We’d love to hear from you</p><h1>Contact</h1></div><p>Talk to us about the menu, a recent order, or catering for your next gathering.</p></header>
        <div className="contact-details-grid">
          <a href={`tel:+${digits}`}><Phone size={20} /><span><small>Call us</small><strong>{settings.whatsapp}</strong></span></a>
          <a href={`mailto:${settings.email}`}><Mail size={20} /><span><small>Email us</small><strong>{settings.email}</strong></span></a>
          <div><MapPin size={20} /><span><small>Find us</small><strong>{settings.address}</strong></span></div>
        </div>
        <div className="contact-actions"><EnquiryButton message="Hello Taste Haven, I have a question about your menu or catering.">Send an enquiry</EnquiryButton><a className="button-outline" href={`https://wa.me/${digits}?text=${encodeURIComponent(settings.whatsappMessage)}`} target="_blank" rel="noreferrer">Message us on WhatsApp</a></div>
        <div className="map-frame"><iframe title={`Map showing ${settings.mapLocation}`} src={`https://maps.google.com/maps?q=${mapQuery}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>
    </main>
  );
}