import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AdminSettingsEditor from "@/components/AdminSettingsEditor";

export const metadata = { title: "Site Settings | Admin", robots: { index: false, follow: false } };

export default function SettingsPage() {
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Website content</p><h1>Site settings</h1><p>Edit the public story, contact details, images and social links.</p></div><Link className="admin-back-link" href="/admin"><ArrowLeft size={15} /> Overview</Link></header>
      <AdminSettingsEditor />
    </div>
  );
}