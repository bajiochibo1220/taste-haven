export function normalizeWhatsAppPhone(phone: string): string | null {
  const internationalDigits = phone.replace(/\D/g, "");
  return /^\d{10,15}$/.test(internationalDigits) ? internationalDigits : null;
}

export function whatsappHref(phone: string, message: string): string | null {
  const internationalDigits = normalizeWhatsAppPhone(phone);
  if (!internationalDigits) return null;
  return `https://wa.me/${internationalDigits}?text=${encodeURIComponent(message)}`;
}
