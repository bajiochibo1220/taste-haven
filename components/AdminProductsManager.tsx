"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Eye, EyeOff, LoaderCircle, Package, Plus, Save, Upload, X } from "lucide-react";

type Product = { id: string; name: string; description: string | null; price: number; imageUrl: string; category: string; isAvailable: boolean };
type ProductForm = Omit<Product, "id">;
const emptyProduct: ProductForm = { name: "", description: "", price: 0, imageUrl: "", category: "Pastries", isAvailable: true };
const money = (price: number) => `KES ${price.toLocaleString("en-KE")}`;

export default function AdminProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [form, setForm] = useState<ProductForm>(emptyProduct);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/products", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not load products.");
      setProducts(data);
      setError("");
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load products.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  function edit(product: Product) {
    setEditingId(product.id);
    setForm({ name: product.name, description: product.description ?? "", price: product.price, imageUrl: product.imageUrl, category: product.category, isAvailable: product.isAvailable });
    setError("");
    setNotice("");
    document.getElementById("admin-product-editor")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function reset() {
    setEditingId(null);
    setForm(emptyProduct);
    setError("");
    setNotice("");
  }

  async function uploadImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const payload = new FormData();
    payload.set("file", file);
    setUploading(true);
    setError("");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Image upload failed.");
      setForm((current) => ({ ...current, imageUrl: data.url }));
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/products", {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, price: Number(form.price), id: editingId ?? undefined }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not save product.");
      if (editingId) setProducts((current) => current.map((item) => item.id === editingId ? data : item));
      else setProducts((current) => [...current, data].sort((a, b) => a.category.localeCompare(b.category) || a.name.localeCompare(b.name)));
      setNotice(editingId ? "Product changes saved." : "Product added to the catalog.");
      setEditingId(null);
      setForm(emptyProduct);
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save product.");
    } finally {
      setSaving(false);
    }
  }

  async function toggleAvailability(product: Product) {
    try {
      const response = await fetch("/api/admin/products", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...product, isAvailable: !product.isAvailable }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not update product.");
      setProducts((current) => current.map((item) => item.id === product.id ? data : item));
    } catch (toggleError) {
      setError(toggleError instanceof Error ? toggleError.message : "Could not update product.");
    }
  }

  return (
    <div className="admin-product-manager">
      <section className="admin-editor" id="admin-product-editor">
        <div className="admin-editor-heading"><div><p className="admin-eyebrow">Catalog editor</p><h2>{editingId ? "Edit product" : "Add a product"}</h2></div>{editingId && <button className="admin-icon-button" onClick={reset} aria-label="Cancel editing"><X size={17} /></button>}</div>
        <form className="admin-editor-form" onSubmit={save}>
          <label>Product name<input required minLength={2} maxLength={120} value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label>Category<input required list="product-categories" maxLength={80} value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} /><datalist id="product-categories">{[...new Set(products.map((product) => product.category))].map((category) => <option key={category} value={category} />)}</datalist></label>
          <label>Price (KES)<input required type="number" min="0" max="1000000" step="1" value={form.price} onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} /></label>
          <label className="admin-field-full">Description<textarea rows={3} maxLength={1000} value={form.description ?? ""} onChange={(event) => setForm({ ...form, description: event.target.value })} /></label>
          <label className="admin-field-full">Image path or URL<div className="admin-image-field-row"><input required value={form.imageUrl} onChange={(event) => setForm({ ...form, imageUrl: event.target.value })} placeholder="/images/products/item.jpg" /><label className="admin-upload-button">{uploading ? <LoaderCircle size={16} className="animate-spin" /> : <Upload size={16} />}<span>{uploading ? "Uploading" : "Upload"}</span><input type="file" accept="image/*" disabled={uploading} onChange={uploadImage} /></label></div></label>
          {form.imageUrl && <div className="admin-product-preview"><Image src={form.imageUrl} alt="Product preview" fill sizes="120px" /></div>}
          <label className="admin-availability"><input type="checkbox" checked={form.isAvailable} onChange={(event) => setForm({ ...form, isAvailable: event.target.checked })} /> Available to order</label>
          <div className="admin-editor-actions"><button className="admin-primary-link" type="submit" disabled={saving || uploading}>{saving ? <LoaderCircle size={16} className="animate-spin" /> : editingId ? <Save size={16} /> : <Plus size={16} />}{saving ? "Saving…" : editingId ? "Save changes" : "Add product"}</button>{!editingId && <button className="admin-secondary-button" type="button" onClick={reset}>Clear</button>}</div>
        </form>
        {error && <p className="admin-inline-error" role="alert">{error}</p>}
        {notice && <p className="admin-save-success"><Check size={16} /> {notice}</p>}
      </section>

      <section className="admin-catalog-list"><div className="admin-section-heading"><div><p className="admin-eyebrow">Client menu</p><h2>Catalog <span className="admin-count">{products.length}</span></h2></div></div>
        {loading ? <div className="admin-empty"><LoaderCircle size={22} /><strong>Loading products…</strong></div> : products.length === 0 ? <div className="admin-empty"><Package size={23} /><strong>No products yet</strong><span>Add the first item using the editor.</span></div> : <div className="admin-products-grid">{products.map((product) => <article className="admin-product" key={product.id}><div className="admin-product-image"><Image src={product.imageUrl} alt={product.name} fill sizes="(max-width:640px) 25vw, 100px" /></div><div className="admin-product-copy"><span className="admin-product-category">{product.category}</span><h2>{product.name}</h2><p>{product.description || "No description"}</p><strong>{money(product.price)}</strong></div><div className="admin-product-actions"><span className={`admin-status ${product.isAvailable ? "status-paid" : "status-failed"}`}>{product.isAvailable ? "Available" : "Hidden"}</span><button className="admin-icon-button" onClick={() => edit(product)} aria-label={`Edit ${product.name}`}>Edit</button><button className="admin-icon-button" onClick={() => toggleAvailability(product)} aria-label={product.isAvailable ? `Hide ${product.name}` : `Publish ${product.name}`}>{product.isAvailable ? <EyeOff size={16} /> : <Eye size={16} />}</button></div></article>)}</div>}
      </section>
    </div>
  );
}