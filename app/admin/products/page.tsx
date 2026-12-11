import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import AdminProductsManager from "@/components/AdminProductsManager";

export default function ProductsPage() {
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Storefront catalog</p><h1>Products</h1><p>Create and update menu items, prices, photos and availability.</p></div><Link className="admin-back-link" href="/admin"><ArrowLeft size={15} /> Overview</Link></header>
      <AdminProductsManager />
    </div>
  );
}