"use client";

import { useEffect, useState, type ChangeEvent } from "react";
import { Check, LoaderCircle, Save, Upload } from "lucide-react";

type Settings = {
  whatsapp: string;
  email: string;
  address: string;
  instagram: string | null;
  facebook: string | null;
  tiktok: string | null;
  heroEyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroImageUrl: string;
  aboutHeading: string;
  aboutDescription: string;
  aboutHighlights: string;
  aboutImageUrl: string;
  cateringHeading: string;
  cateringDescription: string;
  cateringImageUrl: string;
  whatsappMessage: string;
  mapLocation: string;
};

type Field = keyof Settings;
const textFields: { key: Field; label: string; multiline?: boolean }[] = [
  { key: "heroEyebrow", label: "Hero eyebrow" },
  { key: "heroTitle", label: "Welcome headline" },
  { key: "heroDescription", label: "Welcome introduction", multiline: true },
  { key: "aboutHeading", label: "About heading" },
  { key: "aboutDescription", label: "About story", multiline: true },
  { key: "aboutHighlights", label: "Why choose us (one point per line)", multiline: true },
  { key: "cateringHeading", label: "Catering heading" },
  { key: "cateringDescription", label: "Catering introduction", multiline: true },
  { key: "whatsappMessage", label: "WhatsApp default message", multiline: true },
  { key: "mapLocation", label: "Map search location" },
  { key: "whatsapp", label: "WhatsApp number (international digits)" },
  { key: "email", label: "Business email" },
  { key: "address", label: "Business address" },
  { key: "instagram", label: "Instagram URL" },
  { key: "facebook", label: "Facebook URL" },
  { key: "tiktok", label: "TikTok URL" },
];

const imageFields: { key: Field; label: string }[] = [
  { key: "heroImageUrl", label: "Hero photo" },
  { key: "aboutImageUrl", label: "About / menu card image" },
  { key: "cateringImageUrl", label: "Catering image" },
];

export default function AdminSettingsEditor() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState<Field | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings", { cache: "no-store" })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error ?? "Could not load settings.");
        setSettings(data);
      })
      .catch((loadError) => setError(loadError instanceof Error ? loadError.message : "Could not load settings."))
      .finally(() => setLoading(false));
  }, []);

  function update(key: Field, value: string) {
    setSettings((current) => current ? { ...current, [key]: value } : current);
    setSuccess("");
  }

  async function uploadImage(key: Field, event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const payload = new FormData();
    payload.set("file", file);
    setUploading(key);
    setError("");
    try {
      const response = await fetch("/api/upload", { method: "POST", body: payload });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Image upload failed.");
      update(key, data.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "Image upload failed.");
    } finally {
      setUploading(null);
    }
  }

  async function save() {
    if (!settings) return;
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const response = await fetch("/api/admin/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "Could not save settings.");
      setSettings(data);
      setSuccess("Settings saved and published.");
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Could not save settings.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="admin-empty"><LoaderCircle size={22} /><strong>Loading site settings…</strong></div>;
  if (!settings) return <p className="admin-inline-error" role="alert">{error || "Could not load site settings."}</p>;

  return (
    <div className="admin-settings-editor">
      <div className="admin-settings-section"><p className="admin-eyebrow">Public pages</p><h2>Words and imagery</h2><p className="admin-settings-hint">These fields appear on the home, About and catering sections.</p>
        {textFields.slice(0, 9).map(({ key, label, multiline }) => <label className="admin-edit-field" key={key}>{label}{multiline ? <textarea rows={key === "aboutHighlights" ? 4 : 3} value={String(settings[key] ?? "")} onChange={(event) => update(key, event.target.value)} /> : <input value={String(settings[key] ?? "")} onChange={(event) => update(key, event.target.value)} />}</label>)}
        <div className="admin-image-fields">{imageFields.map(({ key, label }) => <div className="admin-edit-field" key={key}><label htmlFor={`setting-${key}`}>{label}</label><div className="admin-image-field-row"><input id={`setting-${key}`} value={String(settings[key] ?? "")} onChange={(event) => update(key, event.target.value)} /><label className="admin-upload-button">{uploading === key ? <LoaderCircle size={16} className="animate-spin" /> : <Upload size={16} />}<span>{uploading === key ? "Uploading" : "Upload"}</span><input type="file" accept="image/*" disabled={uploading !== null} onChange={(event) => uploadImage(key, event)} /></label></div><small>Use an existing `/images/...` path or upload a file to Cloudinary.</small></div>)}</div>
      </div>
      <div className="admin-settings-section"><p className="admin-eyebrow">Customer contact</p><h2>Business details and socials</h2>
        {textFields.slice(9).map(({ key, label }) => <label className="admin-edit-field" key={key}>{label}<input value={String(settings[key] ?? "")} onChange={(event) => update(key, event.target.value)} /></label>)}
      </div>
      {error && <p className="admin-inline-error" role="alert">{error}</p>}
      {success && <p className="admin-save-success"><Check size={16} /> {success}</p>}
      <div className="admin-settings-save"><button className="admin-primary-link" onClick={save} disabled={saving || uploading !== null}>{saving ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}{saving ? "Saving…" : "Save site settings"}</button></div>
    </div>
  );
}