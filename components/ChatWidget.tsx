"use client";
import { useEffect, useState } from "react";

const METHODS = [["WHATSAPP", "WhatsApp"], ["CALL", "Call"], ["SMS", "SMS"]] as const;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [method, setMethod] = useState<string>("WHATSAPP");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const close = () => { setOpen(false); setError(""); if (state === "sent") setState("idle"); };

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ message?: string }>).detail;
      setOpen(true);
      setMessage(detail?.message ?? "");
      setState("idle");
      setError("");
    };
    window.addEventListener("tastehaven:open-inquiry", handleOpen);
    return () => window.removeEventListener("tastehaven:open-inquiry", handleOpen);
  }, []);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const digits = phone.replace(/\D/g, "");
    const normalizedPhone = digits.startsWith("254") ? digits : digits.startsWith("0") ? `254${digits.slice(1)}` : `254${digits}`;
    if (!/^254[17]\d{8}$/.test(normalizedPhone)) {
      setError("Enter a valid Kenyan mobile number, such as 0712 345 678.");
      return;
    }
    setState("sending");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phoneNumber: normalizedPhone, message, contactMethod: method, website: "" }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "We couldn’t send your message. Please try again.");
      setState("sent");
      setPhone("");
      setMessage("");
    } catch (sendError) {
      setState("idle");
      setError(sendError instanceof Error ? sendError.message : "We couldn’t send your message. Please try again.");
    }
  }

  return (
    <>
      <button onClick={() => (open ? close() : setOpen(true))} className="chat-toggle" aria-expanded={open} aria-controls="customer-message-panel">
        <span aria-hidden="true">✉</span> Ask us
      </button>
      {open && (
        <section className="chat-panel" id="customer-message-panel" aria-label="Send a message to Taste Haven">
          <div className="chat-heading"><div><span className="chat-eyebrow">Customer care</span><h2>Send us a message</h2></div><button type="button" onClick={close} aria-label="Close messages" className="chat-close">×</button></div>
          {state === "sent" ? (
            <div className="chat-success"><span>✓</span><h3>Message received</h3><p>Your enquiry is in our customer messages. We’ll contact you using your selected method.</p><button type="button" onClick={() => setState("idle")}>Send another message</button></div>
          ) : (
            <form className="chat-form" onSubmit={send}>
              <p>Ask about the menu, an order, or catering for your next gathering.</p>
              <label>Your Kenyan phone number<input required value={phone} onChange={(event) => setPhone(event.target.value)} inputMode="tel" autoComplete="tel" placeholder="0712 345 678" /></label>
              <label>Your message<textarea required minLength={3} maxLength={1000} value={message} onChange={(event) => setMessage(event.target.value)} rows={4} placeholder="How can we help?" /></label>
              <fieldset><legend>Preferred reply</legend><div className="chat-methods">{METHODS.map(([value, label]) => <button type="button" key={value} onClick={() => setMethod(value)} aria-pressed={method === value} className={method === value ? "selected" : ""}>{label}</button>)}</div></fieldset>
              {error && <p className="chat-error" role="alert">{error}</p>}
              <button type="submit" disabled={state === "sending"} className="chat-submit">{state === "sending" ? "Sending message…" : "Send message"}</button>
            </form>
          )}
        </section>
      )}
    </>
  );
}
