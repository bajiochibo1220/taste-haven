"use client";
import { useState } from "react";

const METHODS = [["WHATSAPP", "WhatsApp"], ["CALL", "Call"], ["SMS", "SMS"]] as const;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState<string>("WHATSAPP");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const close = () => { setOpen(false); setError(""); if (state === "sent") setState("idle"); };

  async function send() {
    setError(""); setState("sending");
    const res = await fetch("/api/inquiries", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phoneNumber: phone, message, contactMethod: method, website: "" }),
    });
    if (res.ok) { setState("sent"); setPhone(""); setMessage(""); }
    else { setState("idle"); setError((await res.json()).error ?? "Something went wrong."); }
  }

  return (
    <>
      <button onClick={() => (open ? close() : setOpen(true))} className="fixed bottom-4 right-4 z-40 rounded-full bg-orange-500 px-4 py-3 font-semibold text-white shadow-lg">
        💬 Ask us
      </button>
      {open && (
        <div className="fixed bottom-20 right-3 z-40 max-h-[80vh] w-[min(340px,calc(100%-24px))] overflow-auto rounded-2xl border border-stone-700 bg-stone-900 p-4 text-stone-50 shadow-xl">
          <button onClick={close} aria-label="Close chat" className="absolute right-3 top-2 text-2xl leading-none text-stone-400">×</button>
          {state === "sent" ? (
            <p>Thanks! We’ll contact you shortly.</p>
          ) : (
            <div className="space-y-3">
              <h3 className="font-serif text-lg">Have a question?</h3>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="Your phone number"
                className="w-full rounded-lg border border-stone-700 bg-stone-950 p-2.5" />
              <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Type your question…"
                className="w-full rounded-lg border border-stone-700 bg-stone-950 p-2.5" />
              <div>
                <p className="mb-1 text-sm text-stone-400">How should we contact you?</p>
                <div className="flex gap-2">
                  {METHODS.map(([v, l]) => (
                    <button key={v} onClick={() => setMethod(v)}
                      className={`flex-1 rounded-lg border p-2 text-sm ${method === v ? "border-orange-500 bg-orange-500" : "border-stone-700"}`}>{l}</button>
                  ))}
                </div>
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button onClick={send} disabled={state === "sending"} className="w-full rounded-lg bg-orange-500 p-2.5 font-semibold disabled:opacity-50">
                {state === "sending" ? "Sending…" : "Send"}
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
