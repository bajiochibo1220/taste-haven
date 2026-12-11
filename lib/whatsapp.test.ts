// Runtime validation coverage for: footer WhatsApp contact links.
import { describe, expect, it } from "vitest";
import { normalizeWhatsAppPhone, whatsappHref } from "./whatsapp";

describe("WhatsApp contact link", () => {
  it("normalizes the international phone and encodes the greeting", () => {
    expect(whatsappHref("+254 712 345 678", "Hello Taste Haven, menu?")).toBe(
      "https://wa.me/254712345678?text=Hello%20Taste%20Haven%2C%20menu%3F",
    );
  });

  it("does not produce a link for an invalid phone number", () => {
    expect(whatsappHref("not a number", "Hello")).toBeNull();
  });

  it("normalizes formatted numbers for admin settings", () => {
    expect(normalizeWhatsAppPhone("+254 712 345 678")).toBe("254712345678");
    expect(normalizeWhatsAppPhone("123")).toBeNull();
  });
});
