import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

export default function StoreFooter() {
  return (
    <footer className="persistent-footer" id="contact">
      <a href="tel:+254708463334"><Phone size={15} /><span>+254 708 463 334</span></a>
      <a href="mailto:duncanmukidanyi@gmail.com"><Mail size={15} /><span>duncanmukidanyi@gmail.com</span></a>
      <span className="footer-location"><MapPin size={15} /><span>Nairobi, Kenya</span></span>
      <nav aria-label="Footer navigation"><Link href="/#home">Back to top ↑</Link><Link href="/terms">Terms & Conditions</Link><Link href="/privacy">Privacy Policy</Link></nav>
    </footer>
  );
}