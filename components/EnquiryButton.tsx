"use client";

import { ArrowRight } from "lucide-react";

export default function EnquiryButton({ message, children = "Send an enquiry" }: { message: string; children?: React.ReactNode }) {
  return <button className="button-primary" type="button" onClick={() => window.dispatchEvent(new CustomEvent("tastehaven:open-inquiry", { detail: { message } }))}>{children}<ArrowRight size={16} /></button>;
}