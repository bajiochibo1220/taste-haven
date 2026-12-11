import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Package } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await prisma.product.findMany({ orderBy: [{ category: "asc" }, { name: "asc" }] });
  return (
    <div className="admin-page">
      <header className="admin-page-heading"><div><p className="admin-eyebrow">Storefront catalog</p><h1>Products</h1><p>{products.length} products in your catalog. Availability controls what customers can order.</p></div><Link className="admin-back-link" href="/admin"><ArrowLeft size={15} /> Overview</Link></header>
      {products.length === 0 ? <section className="admin-table-section"><div className="admin-empty"><Package size={23} /><strong>No products found</strong><span>Run the seed script to add the starter catalog.</span></div></section> : <div className="admin-products-grid">{products.map((product) => <article className="admin-product" key={product.id}><div className="admin-product-image"><Image src={product.imageUrl} alt={product.name} fill sizes="(max-width:640px) 40vw, 150px" /></div><div className="admin-product-copy"><span className="admin-product-category">{product.category}</span><h2>{product.name}</h2><p>{product.description || "No description"}</p><strong>KES {product.price.toLocaleString("en-KE")}</strong></div><span className={`admin-status ${product.isAvailable ? "status-paid" : "status-failed"}`}>{product.isAvailable ? "Available" : "Hidden"}</span></article>)}</div>}
    </div>
  );
}