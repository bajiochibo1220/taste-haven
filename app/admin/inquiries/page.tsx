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
    <div className="mx-auto max-w-2xl space-y-3 p-4">
      <h1 className="font-serif text-2xl">Customer messages</h1>
      {items.length === 0 && <p className="text-stone-500">No messages yet.</p>}
      {items.map((i) => (
        <div key={i.id} className={`rounded-xl border p-4 ${i.status === "NEW" ? "border-orange-500" : "opacity-60"}`}>
          <div className="flex justify-between text-sm">
            <b>+{i.phoneNumber}</b><span>{new Date(i.createdAt).toLocaleString()}</span>
          </div>
          <p className="my-2 whitespace-pre-wrap">{i.message}</p>
          <div className="flex items-center gap-2">
            <a href={href(i)} className="rounded-lg bg-orange-500 px-3 py-1.5 text-white">
              Reply via {i.contactMethod === "CALL" ? "call" : i.contactMethod.toLowerCase()}
            </a>
            <button className="text-sm underline" onClick={() => mark(i.id, i.status === "NEW" ? "HANDLED" : "NEW")}>
              {i.status === "NEW" ? "Mark handled" : "Reopen"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
