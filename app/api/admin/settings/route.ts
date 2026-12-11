import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { normalizeWhatsAppPhone } from "@/lib/whatsapp";

const textLimits: Record<string, number> = {
  heroEyebrow: 120,
  heroTitle: 180,
  heroDescription: 1200,
  aboutHeading: 180,
  aboutDescription: 2400,
  aboutHighlights: 1200,
  cateringHeading: 180,
  cateringDescription: 1200,
  heroImageUrl: 1000,
  aboutImageUrl: 1000,
  cateringImageUrl: 1000,
  whatsappMessage: 500,
  mapLocation: 240,
  address: 240,
  email: 240,
  whatsapp: 32,
};
const optionalLinks = ["instagram", "facebook", "tiktok"] as const;
const imageFields = ["heroImageUrl", "aboutImageUrl", "cateringImageUrl"] as const;

function validImageUrl(value: string): boolean {
  if (/^\/(?!\/)/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "res.cloudinary.com";
  } catch {
    return false;
  }
}

function safeSocialUrl(value: unknown): string | null | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    return url.protocol === "https:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export async function GET() {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const settings = await prisma.siteSetting.upsert({ where: { id: "singleton" }, update: {}, create: {} });
  return NextResponse.json(settings);
}

export async function PATCH(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Invalid settings." }, { status: 400 });

  const data: Record<string, string | null> = {};
  for (const [field, maxLength] of Object.entries(textLimits)) {
    if (!(field in body)) continue;
    if (typeof body[field] !== "string" || body[field].length > maxLength) {
      return NextResponse.json({ error: `${field} must be text no longer than ${maxLength} characters.` }, { status: 400 });
    }
    data[field] = body[field].trim();
    if ((imageFields as readonly string[]).includes(field) && !validImageUrl(data[field] ?? "")) {
      return NextResponse.json({ error: `${field} must be a site image path or HTTPS Cloudinary URL.` }, { status: 400 });
    }
  }
  for (const field of optionalLinks) {
    if (!(field in body)) continue;
    const url = safeSocialUrl(body[field]);
    if (url === undefined) return NextResponse.json({ error: `${field} must be a valid HTTPS link.` }, { status: 400 });
    data[field] = url;
  }
  if ("whatsapp" in data) {
    const whatsapp = normalizeWhatsAppPhone(data.whatsapp ?? "");
    if (!whatsapp) {
      return NextResponse.json({ error: "WhatsApp number must include 10 to 15 digits." }, { status: 400 });
    }
    data.whatsapp = whatsapp;
  }
  if (Object.keys(data).length === 0) return NextResponse.json({ error: "No settings to save." }, { status: 400 });

  const settings = await prisma.siteSetting.upsert({ where: { id: "singleton" }, update: data, create: { id: "singleton", ...data } });
  return NextResponse.json(settings);
}