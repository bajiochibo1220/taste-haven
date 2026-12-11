"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

type Inq = { id: string; phoneNumber: string; message: string; contactMethod: "WHATSAPP" | "CALL" | "SMS"; status: string; createdAt: string };
const href = (i: Inq) =>
  i.contactMethod === "CALL" ? `tel:+${i.phoneNumber}` :
  i.contactMethod === "SMS" ? `sms:+${i.phoneNumber}` : `https://wa.me/${i.phoneNumber}`;

export default function Inquiries() {
  const [items, setItems] = useState<Inq[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const load = async () => {
    try {
      const response = await fetch("/api/inquiries", { cache: "no-store" });
      if (!response.ok) throw new Error(response.status === 401 ? "Your admin session expired. Sign in again." : "Could not load messages.");
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error("Unexpected message response.");
      setItems(data);
      setError("");
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load messages.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { void load(); const timer = setInterval(() => void load(), 15000); return () => clearInterval(timer); }, []);
  const mark = async (id: string, status: string) => {
    try {
      const response = await fetch("/api/inquiries", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
      if (!response.ok) throw new Error("Could not update this message. Refresh and try again.");
      await load();
    } catch (markError) {
      setError(markError instanceof Error ? markError.message : "Could not update this message.");
    }
  };
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Customer care</p><h1>Messages</h1><p>Enquiries from customers about orders, menus and catering.</p></div><div className="admin-heading-actions"><span className="admin-status status-pending">{items.filter((item) => item.status === "NEW").length} new</span><Link className="admin-back-link" href="/admin">Overview</Link></div></header>
      <section className="admin-table-section">
        {error && <p className="admin-inline-error" role="alert">{error}</p>}
        {loading ? <div className="admin-empty"><strong>Loading messages…</strong></div> : items.length === 0 ? <div className="admin-empty"><span className="admin-empty-icon">✉</span><strong>Your inbox is clear</strong><span>New catering and customer messages will appear here.</span></div> : <div className="inquiry-list">{items.map((i) => <article key={i.id} className={`inquiry-item ${i.status === "NEW" ? "is-new" : ""}`}><div className="inquiry-meta"><strong>+{i.phoneNumber}</strong><span>{new Date(i.createdAt).toLocaleString()}</span><span className={`admin-status ${i.status === "NEW" ? "status-pending" : ""}`}>{i.status}</span></div><p>{i.message}</p><div className="inquiry-actions"><a href={href(i)}>Reply via {i.contactMethod === "CALL" ? "call" : i.contactMethod.toLowerCase()}</a><button onClick={() => mark(i.id, i.status === "NEW" ? "HANDLED" : "NEW")}>{i.status === "NEW" ? "Mark handled" : "Reopen"}</button></div></article>)}</div>}
      </section>
    </div>
  );
}
