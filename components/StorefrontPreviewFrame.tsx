"use client";

import { useState } from "react";
import { RefreshCw } from "lucide-react";

export default function StorefrontPreviewFrame() {
  const [version, setVersion] = useState(0);

  return (
    <section className="admin-preview-frame-wrap">
      <div className="admin-preview-toolbar">
        <span>taste-haven · customer view</span>
        <button type="button" onClick={() => setVersion((current) => current + 1)}><RefreshCw size={15} /> Refresh preview</button>
      </div>
      <iframe key={version} className="admin-preview-frame" src="/" title="Taste Haven customer storefront preview" />
    </section>
  );
}