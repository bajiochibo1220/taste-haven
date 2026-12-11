import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Music2, Phone } from "lucide-react";
import { whatsappHref } from "@/lib/whatsapp";

type StoreFooterProps = {
  whatsapp: string;
  email: string;
  mapLocation: string;
  whatsappMessage: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
};

const digitsOnly = (value: string) => value.replace(/\D/g, "");
const prettyPhone = (value: string) => {
  const digits = digitsOnly(value);
  if (digits.length === 12 && digits.startsWith("254")) return `+${digits.slice(0, 3)} ${digits.slice(3, 6)} ${digits.slice(6, 9)} ${digits.slice(9)}`;
  return value;
};

export default function StoreFooter({ whatsapp, whatsappMessage, email, mapLocation, instagram, facebook, tiktok }: StoreFooterProps) {
  const whatsappLink = whatsappHref(whatsapp, whatsappMessage);
  return (
    <footer className="persistent-footer" id="contact">
      <a href={`tel:+${digitsOnly(whatsapp)}`}><Phone size={15} /><span>{prettyPhone(whatsapp)}</span></a>
      <a href={`mailto:${email}`}><Mail size={15} /><span>{email}</span></a>
      <span className="footer-location"><MapPin size={15} /><span>{mapLocation}</span></span>
      <nav aria-label="Footer navigation"><Link href="/#home">Back to top ↑</Link><Link href="/terms">Terms & Conditions</Link><Link href="/privacy">Privacy Policy</Link>{whatsappLink && <a className="footer-whatsapp" href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Contact Taste Haven on WhatsApp" title="WhatsApp"><MessageCircle size={20} /></a>}</nav>
      <div className="footer-socials" aria-label="Social media">
        {instagram && <a href={instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a>}
        {facebook && <a href={facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a>}
        {tiktok && <a href={tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 size={16} /></a>}
      </div>
    </footer>
  );
}