"use client";
import { useState } from "react";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit() {
    setBusy(true); setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.ok) window.location.href = "/admin/inquiries";
    else { setError("Wrong email or password."); setBusy(false); }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-stone-100 p-4 text-stone-900">
      <div className="w-full max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow">
        {/* Light-background logo (brown version from the client) */}
        <Image src="/logo-light.png" alt="Taste haven Bites & Food" width={220} height={80} className="mx-auto" priority />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className="w-full rounded-lg border p-2.5" />
        <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password" className="w-full rounded-lg border p-2.5"
          onKeyDown={(e) => e.key === "Enter" && submit()} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button onClick={submit} disabled={busy} className="w-full rounded-lg bg-orange-500 p-2.5 font-semibold text-white disabled:opacity-50">
          {busy ? "Signing in…" : "Log in"}
        </button>
      </div>
    </main>
  );
}
