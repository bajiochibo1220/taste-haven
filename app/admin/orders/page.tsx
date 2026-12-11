import Link from "next/link";
import { ArrowLeft, ClipboardList } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const money = (value: number) => `KES ${value.toLocaleString("en-KE")}`;

export default async function OrdersPage({ searchParams }: { searchParams: { status?: string } }) {
  const statuses = ["ALL", "PENDING", "PAID", "FAILED"];
  const activeStatus = statuses.includes(searchParams.status ?? "") ? searchParams.status ?? "ALL" : "ALL";
  const orders = await prisma.order.findMany({
    where: activeStatus === "ALL" ? undefined : { status: activeStatus },
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { orderItems: { include: { product: { select: { name: true } } } } },
  });

  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Operations</p><h1>Order desk</h1><p>Payment status and customer order details.</p></div><Link className="admin-back-link" href="/admin"><ArrowLeft size={15} /> Overview</Link></header>
      <nav className="admin-filters" aria-label="Filter orders">{statuses.map((status) => <Link key={status} aria-current={activeStatus === status ? "page" : undefined} href={status === "ALL" ? "/admin/orders" : `/admin/orders?status=${status}`}>{status === "ALL" ? "All orders" : status}</Link>)}</nav>
      <section className="admin-table-section">
        {orders.length === 0 ? <div className="admin-empty"><ClipboardList size={23} /><strong>No {activeStatus === "ALL" ? "orders" : activeStatus.toLowerCase() + " orders"} yet</strong><span>Orders from the storefront will appear here.</span></div> : <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Customer</th><th>Order</th><th>Items</th><th>Total</th><th>Status</th><th>Received</th></tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td><strong>{order.customerName}</strong><small>{order.phoneNumber}{order.location ? ` · ${order.location}` : ""}</small></td><td><code>{order.id.slice(0, 8).toUpperCase()}</code></td><td>{order.orderItems.map((item) => `${item.product.name} × ${item.quantity}`).join(", ")}</td><td>{money(order.totalAmount)}</td><td><span className={`admin-status status-${order.status.toLowerCase()}`}>{order.status}</span></td><td>{order.createdAt.toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" })}</td></tr>)}</tbody></table></div>}
      </section>
    </div>
  );
}