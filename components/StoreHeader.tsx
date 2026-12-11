"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";

export default function StoreHeader({ itemCount = 0, onOpenBasket }: { itemCount?: number; onOpenBasket?: () => void }) {
  const isHome = usePathname() === "/";
  const sectionHref = (section: string) => isHome ? `#${section}` : `/#${section}`;

  return (
    <header className="store-header">
      <Link href="/" aria-label="Taste Haven home">
        <Image className="store-logo" src="/logo.png" alt="Taste Haven Bites & Food" width={650} height={185} priority />
      </Link>
      <nav className="store-nav" aria-label="Main navigation">
        <Link href={sectionHref("menu")}>Menu</Link>
        <Link href={sectionHref("catering")}>Catering</Link>
        <Link href={sectionHref("story")}>Our Promise</Link>
        <Link href={sectionHref("contact")}>Contact</Link>
      </nav>
      {onOpenBasket ? (
        <button className="bag-button" onClick={onOpenBasket} aria-label={`Open basket with ${itemCount} items`}>
          <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
        </button>
      ) : (
        <Link className="bag-button" href="/#menu" aria-label="Browse the menu">
          <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
        </Link>
      )}
    </header>
  );
}