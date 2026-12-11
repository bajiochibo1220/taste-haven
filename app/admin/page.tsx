import Link from "next/link";
import { ArrowRight, ClipboardList, Package, ShoppingBag } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const money = (value: number) => `KES ${value.toLocaleString("en-KE")}`;

export default async function AdminHome() {
	const [products, orders, openOrders, inquiries, recentOrders] = await Promise.all([
		prisma.product.count(),
		prisma.order.count(),
		prisma.order.count({ where: { status: "PENDING" } }),
		prisma.inquiry.count({ where: { status: "NEW" } }),
		prisma.order.findMany({
			take: 6,
			orderBy: { createdAt: "desc" },
			select: { id: true, customerName: true, phoneNumber: true, totalAmount: true, status: true, createdAt: true },
		}),
	]);

	return (
		<div className="admin-page">
			<header className="admin-page-heading">
				<div><p className="admin-eyebrow">Taste Haven · Back office</p><h1>Good morning.</h1><p>Here’s what’s happening with your kitchen today.</p></div>
				<Link className="admin-primary-link" href="/admin/products"><Package size={16} /> View catalog</Link>
			</header>
			<section className="admin-stat-grid" aria-label="Business overview">
				<article className="admin-stat"><span>Catalog items</span><strong>{products}</strong><Link href="/admin/products">Browse products <ArrowRight size={13} /></Link></article>
				<article className="admin-stat"><span>All orders</span><strong>{orders}</strong><Link href="/admin/orders">View orders <ArrowRight size={13} /></Link></article>
				<article className="admin-stat"><span>Awaiting payment</span><strong>{openOrders}</strong><Link href="/admin/orders?status=PENDING">Review pending <ArrowRight size={13} /></Link></article>
				<article className="admin-stat"><span>New messages</span><strong>{inquiries}</strong><Link href="/admin/inquiries">Open inbox <ArrowRight size={13} /></Link></article>
			</section>
			<section className="admin-table-section">
				<div className="admin-section-heading"><div><p className="admin-eyebrow">Latest activity</p><h2>Recent orders</h2></div><Link href="/admin/orders">All orders <ArrowRight size={14} /></Link></div>
				{recentOrders.length === 0 ? <div className="admin-empty"><ShoppingBag size={23} /><strong>No orders yet</strong><span>Customer orders will appear here after checkout.</span></div> : <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Customer</th><th>Phone</th><th>Amount</th><th>Status</th><th>Received</th></tr></thead><tbody>{recentOrders.map((order) => <tr key={order.id}><td>{order.customerName}</td><td>+{order.phoneNumber}</td><td>{money(order.totalAmount)}</td><td><span className={`admin-status status-${order.status.toLowerCase()}`}>{order.status}</span></td><td>{order.createdAt.toLocaleString("en-KE", { dateStyle: "medium", timeStyle: "short" })}</td></tr>)}</tbody></table></div>}
			</section>
			<section className="admin-shortcuts"><Link href="/admin/orders"><ClipboardList size={18} /><span><strong>Order desk</strong><small>Review payments and customer details</small></span><ArrowRight size={15} /></Link><Link href="/admin/inquiries"><ShoppingBag size={18} /><span><strong>Customer messages</strong><small>Reply to catering and menu enquiries</small></span><ArrowRight size={15} /></Link></section>
		</div>
	);
}
