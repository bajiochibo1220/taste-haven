import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { stkPush } from "@/lib/mpesa";
import { rateLimit, clientIp } from "@/lib/ratelimit";

export async function POST(req: Request) {
  if (!rateLimit(`checkout:${clientIp(req)}`, 5, 60_000))
    return NextResponse.json({ error: "Too many attempts. Try again shortly." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const name = String(body?.customerName ?? "").trim();
  const phone = String(body?.phoneNumber ?? "").trim();
  const location = String(body?.location ?? "").trim() || null;
  const items: { productId: string; quantity: number }[] = Array.isArray(body?.items) ? body.items : [];

  if (body?.termsAccepted !== true)
    return NextResponse.json({ error: "Please accept the Terms & Conditions and Privacy Policy to continue." }, { status: 400 });
  if (name.length < 2 || !/^254[17]\d{8}$/.test(phone) || items.length === 0 || items.length > 50)
    return NextResponse.json({ error: "Invalid details. Enter your name, a valid Kenyan mobile number, and at least one item." }, { status: 400 });
  if (items.some((i) => !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 100))
    return NextResponse.json({ error: "Invalid quantity." }, { status: 400 });

  // Prices always come from the DB, never the client.
  const products = await prisma.product.findMany({
    where: { id: { in: items.map((i) => i.productId) }, isAvailable: true },
  });
  const byId = new Map(products.map((p) => [p.id, p]));
  if (items.some((i) => !byId.has(i.productId)))
    return NextResponse.json({ error: "An item is unavailable." }, { status: 400 });

  const total = items.reduce((s, i) => s + byId.get(i.productId)!.price * i.quantity, 0);

  const order = await prisma.order.create({
    data: {
      customerName: name, phoneNumber: phone, location, totalAmount: total,
      orderItems: { create: items.map((i) => ({
        productId: i.productId, quantity: i.quantity, price: byId.get(i.productId)!.price,
      })) },
    },
  });

  try {
    const res = await stkPush({ phone, amount: total, reference: order.id });
    if (String(res.ResponseCode) !== "0") throw new Error("STK rejected");
    await prisma.order.update({
      where: { id: order.id },
      data: { checkoutRequestId: res.CheckoutRequestID, merchantRequestId: res.MerchantRequestID },
    });
    return NextResponse.json({ orderId: order.id });
  } catch (e: any) {
    const providerMessage = e?.response?.data?.errorMessage
      ?? e?.response?.data?.ResponseDescription
      ?? e?.response?.data?.CustomerMessage;
    const safeMessage = typeof providerMessage === "string" && providerMessage.length <= 240
      ? providerMessage
      : "M-Pesa did not accept the request. Check the payment configuration and try again.";
    console.error("STK push failed:", e?.response?.data ?? e?.message);
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    return NextResponse.json({ error: safeMessage }, { status: 502 });
  }
}
