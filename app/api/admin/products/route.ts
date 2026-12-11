import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

function validImageUrl(value: unknown): value is string {
  if (typeof value !== "string" || value.length > 1000) return false;
  if (/^\/(?!\/)/.test(value)) return true;
  try {
    return new URL(value).hostname === "res.cloudinary.com" && new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function parseProduct(body: any) {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const description = typeof body?.description === "string" ? body.description.trim() : "";
  const category = typeof body?.category === "string" ? body.category.trim() : "";
  const price = Number(body?.price);
  if (name.length < 2 || name.length > 120 || description.length > 1000 || category.length < 2 || category.length > 80 || !Number.isFinite(price) || price < 0 || price > 1_000_000 || !validImageUrl(body?.imageUrl)) return null;
  if (typeof body?.isAvailable !== "boolean") return null;
  return { name, description: description || null, category, price, imageUrl: body.imageUrl, isAvailable: body.isAvailable };
}

export async function GET() {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await prisma.product.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] }));
}

export async function POST(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const product = parseProduct(await req.json().catch(() => null));
  if (!product) return NextResponse.json({ error: "Check the product name, category, price, and image URL." }, { status: 400 });
  return NextResponse.json(await prisma.product.create({ data: product }), { status: 201 });
}

export async function PATCH(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = await req.json().catch(() => null);
  if (typeof body?.id !== "string") return NextResponse.json({ error: "Product id is required." }, { status: 400 });
  const product = parseProduct(body);
  if (!product) return NextResponse.json({ error: "Check the product name, category, price, and image URL." }, { status: 400 });
  return NextResponse.json(await prisma.product.update({ where: { id: body.id }, data: product }));
}