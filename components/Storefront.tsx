"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, BadgeCheck, Check, ChefHat, Minus, Plus, ShieldCheck, ShoppingBag, Trash2, Truck, UtensilsCrossed, X } from "lucide-react";
import StoreHeader from "@/components/StoreHeader";

export type StoreProduct = {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string;
  category: string;
};

type CheckoutState = "idle" | "submitting" | "awaiting" | "paid" | "failed" | "timeout";
const kes = (value: number) => `KES ${value.toLocaleString("en-KE")}`;

export default function Storefront({ products, mpesaMode }: { products: StoreProduct[]; mpesaMode: "sandbox" | "production" }) {
  const categories = ["All", ...Array.from(new Set(products.map((product) => product.category)))];
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [location, setLocation] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>("idle");
  const [checkoutError, setCheckoutError] = useState("");
  const [orderId, setOrderId] = useState("");

  const visibleProducts = category === "All" ? products : products.filter((product) => product.category === category);
  const cartItems = products.filter((product) => (cart[product.id] ?? 0) > 0);
  const itemCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = cartItems.reduce((total, product) => total + product.price * cart[product.id], 0);

  useEffect(() => {
    if (!orderId || checkoutState !== "awaiting") return;
    let attempts = 0;
    const timer = window.setInterval(async () => {
      attempts += 1;
      try {
        const response = await fetch(`/api/orders/status/${orderId}`, { cache: "no-store" });
        if (response.ok) {
          const data = await response.json();
          if (data.status === "PAID") {
            setCheckoutState("paid");
            setCart({});
            setTermsAccepted(false);
            window.clearInterval(timer);
            return;
          }
          if (data.status === "FAILED") {
            setCheckoutState("failed");
            window.clearInterval(timer);
            return;
          }
        }
      } catch {
        // Continue polling while the M-Pesa callback is pending.
      }
      if (attempts >= 30) {
        setCheckoutState("timeout");
        window.clearInterval(timer);
      }
    }, 3000);
    return () => window.clearInterval(timer);
  }, [orderId, checkoutState]);

  function changeQuantity(productId: string, delta: number) {
    setCart((current) => {
      const quantity = (current[productId] ?? 0) + delta;
      if (quantity <= 0) {
        const next = { ...current };
        delete next[productId];
        return next;
      }
      return { ...current, [productId]: quantity };
    });
    if (checkoutState !== "idle" && checkoutState !== "paid") setCheckoutState("idle");
  }

  function removeFromCart(productId: string) {
    setCart((current) => {
      const next = { ...current };
      delete next[productId];
      return next;
    });
    setCheckoutError("");
    if (checkoutState !== "idle" && checkoutState !== "paid") setCheckoutState("idle");
  }

  async function submitCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCheckoutError("");
    const digits = phoneNumber.replace(/\D/g, "");
    const normalizedPhone = digits.startsWith("254") ? digits : digits.startsWith("0") ? `254${digits.slice(1)}` : `254${digits}`;
    if (!/^254[17]\d{8}$/.test(normalizedPhone)) {
      setCheckoutError("Enter a valid Kenyan mobile number, such as 0712 345 678.");
      return;
    }
    setCheckoutState("submitting");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          phoneNumber: normalizedPhone,
          location,
          termsAccepted,
          items: cartItems.map((product) => ({ productId: product.id, quantity: cart[product.id] })),
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error ?? "We could not start your payment. Please try again.");
      setOrderId(data.orderId);
      setCheckoutState("awaiting");
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "We could not start your payment. Please try again.");
      setCheckoutState("failed");
    }
  }

  function closeCart() {
    setCartOpen(false);
    setCheckoutError("");
    if (checkoutState === "paid") setCheckoutState("idle");
  }

  return (
    <main className="storefront">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader itemCount={itemCount} onOpenBasket={() => setCartOpen(true)} />

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow">Bites & food, made with care</p>
          <h1>Good food.<br /><em>Full hearts.</em></h1>
          <p>Welcome to Taste Haven, where fresh bakes and generous Kenyan flavours turn an everyday meal into a reason to gather.</p>
          <div className="hero-actions"><a className="button-primary" href="#menu">Explore the menu <ArrowRight size={16} /></a><a className="button-outline" href="#catering">Plan your event</a></div>
        </div>
        <div className="hero-photo-wrap"><Image className="hero-photo" src="/images/catering/samosa-platter.jpg" alt="Freshly prepared samosas served for sharing" fill priority sizes="(max-width: 640px) 100vw, 50vw" /><div className="hero-photo-label"><strong>Made for sharing</strong><span>From our kitchen to your table</span></div></div>
      </section>

      <div className="service-ribbon"><div><ChefHat size={17} /> Fresh from the kitchen</div><div><UtensilsCrossed size={17} /> Bakes & Kenyan favourites</div><div><Truck size={17} /> Catering for every gathering</div><div><ShieldCheck size={17} /> Simple M-Pesa checkout</div></div>

      <section className="content-section" id="menu">
        <div className="section-heading"><div><p className="eyebrow">A little something for everyone</p><h2>Find your new favourite.</h2></div><p>Small-batch bakes, joyful treats and food made to bring people together. Choose a bite and add it to your basket.</p></div>
        <div className="category-tabs" role="group" aria-label="Filter menu by category">{categories.map((item) => <button key={item} className="category-tab" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="product-grid">
          {visibleProducts.length === 0 && <p className="empty-products">There are no available items in this category just yet. Please check back soon.</p>}
          {visibleProducts.map((product) => <article key={product.id} className="product-card"><div className="product-image-wrap"><Image className="product-image" src={product.imageUrl} alt={product.name} fill sizes="(max-width:640px) 48vw, (max-width:900px) 30vw, 22vw" /><span className="product-category">{product.category}</span></div><div className="product-info"><h3 className="product-title">{product.name}</h3><p className="product-description">{product.description || "Freshly prepared with care, ready to enjoy."}</p><div className="product-bottom"><span className="product-price">{kes(product.price)}</span><button className={`add-button ${cart[product.id] ? "is-in-cart" : ""}`} onClick={() => changeQuantity(product.id, 1)} aria-label={`Add ${product.name} to cart`} title="Add to cart"><span>{cart[product.id] ? `Added · ${cart[product.id]}` : "Add to cart"}</span><Plus size={16} /></button></div></div></article>)}
        </div>
      </section>

      <section className="content-section story-section" id="story">
        <div className="story-copy"><p className="eyebrow">The Taste Haven difference</p><h2>Made with care.<br />Remembered with joy.</h2><p>We believe good food does more than fill a plate. It welcomes guests, brings families together and makes every celebration feel personal. From the first batch to the final serving, we put care into every detail.</p><div className="story-points"><div className="story-point"><BadgeCheck size={19} /> Freshly prepared in small batches</div><div className="story-point"><BadgeCheck size={19} /> Generous portions for sharing</div><div className="story-point"><BadgeCheck size={19} /> Menu for sweet and savoury tastes</div><div className="story-point"><BadgeCheck size={19} /> Nairobi service for real occasions</div></div></div>
        <div className="brand-card-image"><Image src="/images/brand/card-menu.jpg" alt="Taste Haven catering menu featuring samosas, meat, rice, chapatis and doughnuts" fill sizes="(max-width:640px) 100vw, 48vw" /></div>
      </section>

      <section className="content-section catering-section" id="catering"><div className="catering-copy"><p className="eyebrow">For the moments that matter</p><h2>Gather well.<br />We’ll bring the good food.</h2><p>Weddings, anniversaries, luncheons, birthdays, social events and meetings: tell us what you’re planning and we’ll help make the table feel welcoming.</p><button className="button-primary" type="button" onClick={() => window.dispatchEvent(new CustomEvent("tastehaven:open-inquiry", { detail: { message: "Hello Taste Haven, I’d like to ask about catering for an event." } }))}>Ask about catering <ArrowRight size={16} /></button></div><div className="catering-photo"><Image src="/images/brand/card-contact.jpg" alt="Taste Haven catering contact card with a prepared buffet" fill sizes="(max-width:640px) 100vw, 40vw" /></div></section>


      {cartOpen && <><button className="cart-backdrop" onClick={closeCart} aria-label="Close basket" /><aside className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-heading"><h2 id="cart-title">Your basket <span>({itemCount})</span></h2><button className="icon-button" onClick={closeCart} aria-label="Close basket"><X size={19} /></button></div>
        <div className="cart-body">{cartItems.length === 0 ? <div className="cart-empty"><div><ShoppingBag size={28} /><p>Your basket is waiting for something delicious.</p><button className="button-outline" onClick={closeCart}>Browse the menu</button></div></div> : cartItems.map((product) => <div className="cart-line" key={product.id}><div className="cart-thumb"><Image src={product.imageUrl} alt="" fill sizes="68px" /></div><div><h3>{product.name}</h3><p>{kes(product.price)}</p><div className="quantity-control"><button className="quantity-button" onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={13} /></button><span>{cart[product.id]}</span><button className="quantity-button" onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={13} /></button></div></div><strong>{kes(product.price * cart[product.id])}</strong><button className="remove-cart-item" onClick={() => removeFromCart(product.id)} aria-label={`Delete ${product.name} from cart`} title="Delete item"><Trash2 size={16} /></button></div>)}</div>
        <div className="cart-footer"><p className="cart-total"><span>Total</span><strong>{kes(cartTotal)}</strong></p>
          {checkoutState === "awaiting" && <p className="checkout-message">Check your phone and enter your M-Pesa PIN to complete payment.</p>}
          {checkoutState === "paid" && <p className="checkout-message is-success"><Check size={15} /> Payment confirmed. Thank you for your order!</p>}
          {checkoutState === "failed" && !checkoutError && <p className="checkout-message is-error">Payment was not completed. You can try again.</p>}
          {checkoutState === "timeout" && <p className="checkout-message">No confirmation received yet. Check your M-Pesa messages before retrying.</p>}
          {checkoutError && <p className="checkout-message is-error">{checkoutError}</p>}
          {cartItems.length > 0 && checkoutState !== "paid" && <form className="checkout-form" onSubmit={submitCheckout}><label>Your name<input required minLength={2} maxLength={100} value={customerName} onChange={(event) => setCustomerName(event.target.value)} placeholder="Name for the order" autoComplete="name" /></label><label>M-Pesa phone<input required type="tel" value={phoneNumber} onChange={(event) => setPhoneNumber(event.target.value)} placeholder="07xx xxx xxx" autoComplete="tel" /></label><label>Delivery or pickup details<input value={location} onChange={(event) => setLocation(event.target.value)} placeholder="Area or pickup note (optional)" /></label><label className="terms-consent"><input required type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)} /><span>I agree to the <Link href="/terms" target="_blank" rel="noreferrer">Terms & Conditions</Link> and <Link href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</Link>.</span></label><p className={`payment-note ${mpesaMode === "sandbox" ? "is-sandbox" : ""}`}><ShieldCheck size={15} /> {mpesaMode === "production" ? "A live M-Pesa prompt will be sent to your phone. Never share your PIN." : "Sandbox mode: no real PIN prompt is sent. Configure live Daraja credentials for production payments."}</p><button className="button-primary checkout-submit" type="submit" disabled={checkoutState === "submitting" || checkoutState === "awaiting"}>{checkoutState === "submitting" ? "Starting payment…" : `Pay ${kes(cartTotal)} with M-Pesa →`}</button></form>}
        </div>
      </aside></>}
    </main>
  );
}