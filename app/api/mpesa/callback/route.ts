import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const ack = NextResponse.json({ ResultCode: 0, ResultDesc: "Accepted" });
  try {
    const cb = (await req.json())?.Body?.stkCallback;
    if (!cb?.CheckoutRequestID) return ack;
    // Only transition orders still PENDING, so replays can't flip a final status.
    // Safaricom does not sign callbacks; amount is cross-checked below.
    const order = await prisma.order.findUnique({ where: { checkoutRequestId: cb.CheckoutRequestID } });
    if (!order || order.status !== "PENDING") return ack;

    if (Number(cb.ResultCode) === 0) {
      const paid = cb.CallbackMetadata?.Item?.find((i: any) => i.Name === "Amount")?.Value;
      const paidAmount = typeof paid === "number" ? paid : Number(paid);
      const ok = Number.isFinite(paidAmount) && paidAmount === Math.ceil(order.totalAmount);
      await prisma.order.update({ where: { id: order.id }, data: { status: ok ? "PAID" : "FAILED" } });
    } else {
      await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    }
  } catch (e) {
    console.error("mpesa callback error", e);
  }
  return ack;
}
