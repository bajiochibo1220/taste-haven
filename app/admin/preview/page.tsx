import { ExternalLink } from "lucide-react";
import Link from "next/link";
import StorefrontPreviewFrame from "@/components/StorefrontPreviewFrame";

export const metadata = { title: "Storefront Preview | Admin", robots: { index: false, follow: false } };

export default function StorefrontPreview() {
  return (
    <div className="admin-page admin-preview-page">
      <header className="admin-page-heading">
        <div><p className="admin-eyebrow">Live site</p><h1>Storefront preview</h1><p>Preview the customer-facing site without leaving the admin workspace.</p></div>
        <Link className="admin-back-link" href="/" target="_blank" rel="noreferrer"><ExternalLink size={15} /> Open full view</Link>
      </header>
      <StorefrontPreviewFrame />
    </div>
  );
}