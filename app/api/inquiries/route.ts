import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { rateLimit, clientIp } from "@/lib/ratelimit";

const METHODS = ["WHATSAPP", "CALL", "SMS"];

// Public: customers send an enquiry.
export async function POST(req: Request) {
  if (!rateLimit(`inq:${clientIp(req)}`, 3, 10 * 60_000))
    return NextResponse.json({ error: "Too many messages. Please try later." }, { status: 429 });
  const b = await req.json().catch(() => null);
  if (b?.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this hidden field
  let phone = String(b?.phoneNumber ?? "").replace(/\s+/g, "");
  if (/^0[17]\d{8}$/.test(phone)) phone = "254" + phone.slice(1);
  const message = String(b?.message ?? "").trim();
  const method = String(b?.contactMethod ?? "");
  if (!/^254[17]\d{8}$/.test(phone) || message.length < 3 || message.length > 1000 || !METHODS.includes(method))
    return NextResponse.json({ error: "Invalid details." }, { status: 400 });
  await prisma.inquiry.create({ data: { phoneNumber: phone, message, contactMethod: method } });
  return NextResponse.json({ ok: true });
}

// Admin only.
export async function GET() {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json(await prisma.inquiry.findMany({ orderBy: { createdAt: "desc" }, take: 200 }));
}

export async function PATCH(req: Request) {
  if (!(await getServerSession(authOptions))) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, status } = await req.json();
  if (!["NEW", "HANDLED"].includes(status)) return NextResponse.json({ error: "Bad status" }, { status: 400 });
  await prisma.inquiry.update({ where: { id }, data: { status } });
  return NextResponse.json({ ok: true });
}
