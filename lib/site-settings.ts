import { prisma } from "@/lib/prisma";

export const DEFAULT_SITE_SETTINGS = {
  whatsapp: "254708463334",
  email: "duncanmukidanyi@gmail.com",
  address: "P.O. Box 00100, Nairobi",
  instagram: null,
  facebook: null,
  tiktok: null,
  heroEyebrow: "Bites & food, made with care",
  heroTitle: "Good food. Full hearts.",
  heroDescription: "Welcome to Taste Haven, where fresh bakes and generous Kenyan flavours turn an everyday meal into a reason to gather.",
  heroImageUrl: "/images/catering/samosa-platter.jpg",
  aboutHeading: "Made with care. Remembered with joy.",
  aboutDescription: "We believe good food does more than fill a plate. It welcomes guests, brings families together and makes every celebration feel personal. From the first batch to the final serving, we put care into every detail.",
  aboutHighlights: "Freshly prepared in small batches\nGenerous portions for sharing\nMenu for sweet and savoury tastes\nNairobi service for real occasions",
  aboutImageUrl: "/images/brand/card-menu.jpg",
  cateringHeading: "Gather well. We’ll bring the good food.",
  cateringDescription: "Weddings, anniversaries, luncheons, birthdays, social events and meetings: tell us what you’re planning and we’ll help make the table feel welcoming.",
  cateringImageUrl: "/images/brand/card-contact.jpg",
  whatsappMessage: "Hello Taste Haven, I’d like to ask about your menu.",
  mapLocation: "Nairobi, Kenya",
};

export type PublicSiteSettings = {
  whatsapp: string;
  email: string;
  address: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImageUrl: string;
  aboutHeading: string;
  aboutDescription: string;
  aboutHighlights: string;
  aboutImageUrl: string;
  cateringHeading: string;
  cateringDescription: string;
  cateringImageUrl: string;
  whatsappMessage: string;
  mapLocation: string;
};

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const settings = await prisma.siteSetting.findUnique({ where: { id: "singleton" } });
  return settings ? { ...DEFAULT_SITE_SETTINGS, ...settings } : DEFAULT_SITE_SETTINGS;
}