import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AdminGalleryManager from "@/components/AdminGalleryManager";

export const metadata = { title: "Gallery | Admin", robots: { index: false, follow: false } };

export default function GalleryPage() {
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Visual library</p><h1>Gallery</h1><p>Manage approved images shown on the public gallery page.</p></div><Link className="admin-back-link" href="/admin"><ArrowLeft size={15} /> Overview</Link></header>
      <AdminGalleryManager />
    </div>
  );
}