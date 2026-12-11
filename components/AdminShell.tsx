"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { ArrowUpRight, ClipboardList, Eye, Images, LayoutDashboard, LogOut, Mail, Package, Settings } from "lucide-react";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/orders", label: "Orders", icon: ClipboardList },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/settings", label: "Settings", icon: Settings },
  { href: "/admin/preview", label: "Preview", icon: Eye },
  { href: "/admin/inquiries", label: "Messages", icon: Mail },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname === "/admin/login") return <>{children}</>;

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link href="/admin" className="admin-brand"><Image src="/logo.png" alt="Taste Haven" width={650} height={185} priority /><span>ADMIN WORKSPACE</span></Link>
        <nav className="admin-nav" aria-label="Admin navigation">{links.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);
          return <Link key={href} href={href} className={active ? "active" : ""}><Icon size={17} /><span>{label}</span></Link>;
        })}</nav>
        <Link className="admin-storefront-link" href="/"><ArrowUpRight size={15} /> View storefront</Link>
        <button className="admin-signout" onClick={() => signOut({ callbackUrl: "/admin/login" })}><LogOut size={16} /> Sign out</button>
      </aside>
      <main className="admin-main">{children}</main>
    </div>
  );
}