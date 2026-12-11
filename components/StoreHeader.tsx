"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import ThemeSelector from "@/components/ThemeSelector";

export default function StoreHeader({ itemCount = 0, onOpenBasket }: { itemCount?: number; onOpenBasket?: () => void }) {
  return (
    <header className="store-header">
      <Link href="/" aria-label="Taste Haven home">
        <Image className="store-logo" src="/logo.png" alt="Taste Haven Bites & Food" width={650} height={185} priority />
      </Link>
      <nav className="store-nav" aria-label="Main navigation">
        <Link href="/about">About</Link>
        <Link href="/menu">Menu</Link>
        <Link href="/gallery">Gallery</Link>
        <Link href="/#catering">Catering</Link>
        <Link href="/#story">Our Promise</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="header-actions">
        <ThemeSelector />
        {onOpenBasket ? (
          <button className="bag-button" onClick={onOpenBasket} aria-label={`Open basket with ${itemCount} items`}>
            <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
          </button>
        ) : (
          <Link className="bag-button" href="/#menu" aria-label="Browse the menu">
            <ShoppingBag size={17} /><span>Basket</span><span className="bag-count">{itemCount}</span>
          </Link>
        )}
      </div>
    </header>
  );
}