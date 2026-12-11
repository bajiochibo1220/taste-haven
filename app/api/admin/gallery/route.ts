import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function validImageUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 1000) return false;
  if (/^\/(?!\/)/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname === "res.cloudinary.com";
  } catch {
    return false;
  }
}

export async function GET() {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await prisma.galleryImage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] }));
}

export async function POST(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  const imageUrl = body?.imageUrl;
  const altText = typeof body?.altText === "string" ? body.altText.trim() : "";
  const caption = typeof body?.caption === "string" ? body.caption.trim() : "";
  if (!validImageUrl(imageUrl) || altText.length < 3 || altText.length > 200 || caption.length > 240) {
    return NextResponse.json({ error: "Provide a valid image URL, descriptive alt text, and a short caption." }, { status: 400 });
  }
  await prisma.siteSetting.upsert({ where: { id: "singleton" }, update: {}, create: {} });
  const item = await prisma.galleryImage.create({ data: { imageUrl, altText, caption: caption || null, siteSettingId: "singleton" } });
  return NextResponse.json(item, { status: 201 });
}

export async function PATCH(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (typeof body?.id !== "string") return NextResponse.json({ error: "Gallery item id is required." }, { status: 400 });
  const data: { imageUrl?: string; altText?: string; caption?: string | null; isVisible?: boolean; sortOrder?: number } = {};
  if ("imageUrl" in body) {
    if (!validImageUrl(body.imageUrl)) return NextResponse.json({ error: "Image URL must be a site path or an HTTPS Cloudinary URL." }, { status: 400 });
    data.imageUrl = body.imageUrl;
  }
  if ("altText" in body) {
    if (typeof body.altText !== "string" || body.altText.trim().length < 3 || body.altText.trim().length > 200) return NextResponse.json({ error: "Alt text must be 3 to 200 characters." }, { status: 400 });
    data.altText = body.altText.trim();
  }
  if ("caption" in body) data.caption = typeof body.caption === "string" && body.caption.trim() ? body.caption.trim().slice(0, 240) : null;
  if ("isVisible" in body) {
    if (typeof body.isVisible !== "boolean") return NextResponse.json({ error: "Visibility must be true or false." }, { status: 400 });
    data.isVisible = body.isVisible;
  }
  if ("sortOrder" in body) {
    if (!Number.isInteger(body.sortOrder)) return NextResponse.json({ error: "Sort order must be a whole number." }, { status: 400 });
    data.sortOrder = body.sortOrder;
  }
  if (Object.keys(data).length === 0) return NextResponse.json({ error: "No gallery changes provided." }, { status: 400 });
  return NextResponse.json(await prisma.galleryImage.update({ where: { id: body.id }, data }));
}

export async function DELETE(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (typeof body?.id !== "string") return NextResponse.json({ error: "Gallery item id is required." }, { status: 400 });
  await prisma.galleryImage.delete({ where: { id: body.id } });
  return NextResponse.json({ ok: true });
}