import { MessageCircle } from "lucide-react";

export default function WhatsAppButton({ phone, message }: { phone: string; message: string }) {
  const number = phone.replace(/\D/g, "");
  const href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  return <a className="whatsapp-floating" href={href} target="_blank" rel="noreferrer" aria-label="Chat with Taste Haven on WhatsApp">
    <MessageCircle size={20} /><span>WhatsApp us</span>
  </a>;
}