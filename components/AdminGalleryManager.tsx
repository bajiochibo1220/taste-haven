"use client";

import Image from "next/image";
import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import { Check, Eye, EyeOff, ImagePlus, LoaderCircle, Save, Trash2, Upload } from "lucide-react";

type GalleryImage = { id: string; imageUrl: string; altText: string; caption: string | null; sortOrder: number; isVisible: boolean };

export default function AdminGalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [imageUrl, setImageUrl] = useState("");
  const [altText, setAltText] = useState("");
  const [caption, setCaption] = useState("");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function load() {
    setLoading(true);
    try {
      const response = await fetch("/api/admin/gallery", { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not load gallery.");
      setImages(data);
      setError("");
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Could not load gallery.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, []);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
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
      setImageUrl(data.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function addImage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const response = await fetch("/api/admin/gallery", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ imageUrl, altText, caption }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not add gallery image.");
      setImages((current) => [...current, data].sort((a, b) => a.sortOrder - b.sortOrder));
      setImageUrl("");
      setAltText("");
      setCaption("");
      setNotice("Image added to the gallery.");
    } catch (addError) {
      setError(addError instanceof Error ? addError.message : "Could not add gallery image.");
    } finally {
      setSaving(false);
    }
  }

  async function updateImage(id: string, updates: Partial<GalleryImage>) {
    const current = images.find((image) => image.id === id);
    if (!current) return;
    setError("");
    try {
      const response = await fetch("/api/admin/gallery", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...current, ...updates }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not update gallery image.");
      setImages((items) => items.map((image) => image.id === id ? data : image));
      setNotice("Gallery changes saved.");
    } catch (updateError) {
      setError(updateError instanceof Error ? updateError.message : "Could not update gallery image.");
    }
  }

  async function deleteImage(id: string) {
    if (!window.confirm("Remove this image from the gallery?")) return;
    try {
      const response = await fetch("/api/admin/gallery", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not delete gallery image.");
      setImages((items) => items.filter((image) => image.id !== id));
    } catch (deleteError) {
      setError(deleteError instanceof Error ? deleteError.message : "Could not delete gallery image.");
    }
  }

  return (
    <div className="admin-gallery-manager">
      <section className="admin-editor">
        <div className="admin-editor-heading"><div><p className="admin-eyebrow">Approved imagery</p><h2>Add gallery image</h2></div><ImagePlus size={20} /></div>
        <form className="admin-editor-form" onSubmit={addImage}>
          <label className="admin-field-full">Image path or URL<div className="admin-image-field-row"><input required value={imageUrl} onChange={(event) => setImageUrl(event.target.value)} placeholder="/images/catering/dish.jpg" /><label className="admin-upload-button">{uploading ? <LoaderCircle size={16} className="animate-spin" /> : <Upload size={16} />}<span>{uploading ? "Uploading" : "Upload"}</span><input type="file" accept="image/*" disabled={uploading} onChange={upload} /></label></div></label>
          <label>Accessible image description<input required minLength={3} maxLength={200} value={altText} onChange={(event) => setAltText(event.target.value)} placeholder="Describe what's shown" /></label>
          <label>Caption<input maxLength={240} value={caption} onChange={(event) => setCaption(event.target.value)} placeholder="Optional caption" /></label>
          <button className="admin-primary-link" type="submit" disabled={saving || uploading}>{saving ? <LoaderCircle size={16} className="animate-spin" /> : <ImagePlus size={16} />}{saving ? "Adding…" : "Add to gallery"}</button>
        </form>
      </section>
      {error && <p className="admin-inline-error" role="alert">{error}</p>}
      {notice && <p className="admin-save-success"><Check size={16} /> {notice}</p>}
      <section className="admin-gallery-grid" aria-label="Current gallery images">
        {loading ? <div className="admin-empty"><LoaderCircle size={22} /><strong>Loading gallery…</strong></div> : images.length === 0 ? <div className="admin-empty"><ImagePlus size={23} /><strong>No gallery images yet</strong><span>Add approved photos above.</span></div> : images.map((image) => <article className="admin-gallery-card" key={image.id}>
          <div className="admin-gallery-image"><Image src={image.imageUrl} alt={image.altText} fill sizes="(max-width:640px) 90vw, 360px" /></div>
          <div className="admin-gallery-fields"><label>Alt text<input value={image.altText} onChange={(event) => setImages((items) => items.map((item) => item.id === image.id ? { ...item, altText: event.target.value } : item))} onBlur={(event) => void updateImage(image.id, { altText: event.target.value })} /></label><label>Caption<input value={image.caption ?? ""} onChange={(event) => setImages((items) => items.map((item) => item.id === image.id ? { ...item, caption: event.target.value } : item))} onBlur={(event) => void updateImage(image.id, { caption: event.target.value })} /></label></div>
          <div className="admin-gallery-actions"><button className="admin-secondary-button" onClick={() => void updateImage(image.id, { sortOrder: image.sortOrder - 1 })}>Move up</button><button className="admin-icon-button" onClick={() => void updateImage(image.id, { isVisible: !image.isVisible })} aria-label={image.isVisible ? "Hide image" : "Show image"}>{image.isVisible ? <EyeOff size={16} /> : <Eye size={16} />}{image.isVisible ? "Hide" : "Show"}</button><button className="admin-icon-button is-danger" onClick={() => void deleteImage(image.id)} aria-label="Delete image"><Trash2 size={16} /> Delete</button></div>
        </article>)}
      </section>
    </div>
  );
}