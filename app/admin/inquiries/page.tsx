"use client";
import { useEffect, useState } from "react";

type Inq = { id: string; phoneNumber: string; message: string; contactMethod: "WHATSAPP" | "CALL" | "SMS"; status: string; createdAt: string };
const href = (i: Inq) =>
  i.contactMethod === "CALL" ? `tel:+${i.phoneNumber}` :
  i.contactMethod === "SMS" ? `sms:+${i.phoneNumber}` : `https://wa.me/${i.phoneNumber}`;

export default function Inquiries() {
  const [items, setItems] = useState<Inq[]>([]);
  const load = () => fetch("/api/inquiries").then((r) => r.json()).then((d) => Array.isArray(d) && setItems(d));
  useEffect(() => { load(); const t = setInterval(load, 15000); return () => clearInterval(t); }, []);
  const mark = async (id: string, status: string) => {
    await fetch("/api/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    load();
  };
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Customer care</p><h1>Messages</h1><p>Enquiries from customers about orders, menus and catering.</p></div><span className="admin-status status-pending">{items.filter((item) => item.status === "NEW").length} new</span></header>
      <section className="admin-table-section">
        {items.length === 0 ? <div className="admin-empty"><span className="admin-empty-icon">✉</span><strong>Your inbox is clear</strong><span>New catering and customer messages will appear here.</span></div> : <div className="inquiry-list">{items.map((i) => <article key={i.id} className={`inquiry-item ${i.status === "NEW" ? "is-new" : ""}`}><div className="inquiry-meta"><strong>+{i.phoneNumber}</strong><span>{new Date(i.createdAt).toLocaleString()}</span><span className={`admin-status ${i.status === "NEW" ? "status-pending" : ""}`}>{i.status}</span></div><p>{i.message}</p><div className="inquiry-actions"><a href={href(i)}>Reply via {i.contactMethod === "CALL" ? "call" : i.contactMethod.toLowerCase()}</a><button onClick={() => mark(i.id, i.status === "NEW" ? "HANDLED" : "NEW")}>{i.status === "NEW" ? "Mark handled" : "Reopen"}</button></div></article>)}</div>}
      </section>
    </div>
  );
}
