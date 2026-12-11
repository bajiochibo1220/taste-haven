import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";

export const metadata = {
  title: "Terms & Conditions",
  description: "Read Taste Haven ordering, payment, catering, collection and delivery terms.",
};

export default function TermsPage() {
  return (
    <main className="storefront legal-page">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader />
      <article className="legal-content">
        <p className="eyebrow">A clear table for everyone</p>
        <h1>Terms & Conditions</h1>
        <p className="legal-updated">Last updated: December 11, 2026</p>
        <p>These terms cover orders placed with Taste Haven Bites & Food through this website. By submitting an order, you confirm that the order and contact details are correct and that you agree to these terms.</p>
        <h2>Orders and availability</h2>
        <p>Menu items and prices are shown in Kenyan shillings. An order is a request to purchase; it is accepted when payment is confirmed and Taste Haven confirms availability. Items are prepared in limited batches, so we may contact you if an item is unavailable.</p>
        <h2>Payment</h2>
        <p>Online checkout uses an M-Pesa STK Push to the Kenyan mobile number you provide. Review the amount and business details on your phone before entering your M-Pesa PIN. Taste Haven will never ask you to disclose your PIN. An order is not marked paid until the payment provider confirms it.</p>
        <h2>Collection, delivery and catering</h2>
        <p>Provide accurate pickup or delivery details at checkout. Catering requests are enquiries until our team confirms the menu, price, date and arrangements with you. Delivery availability and any related charges are confirmed directly with the customer.</p>
        <h2>Changes and cancellations</h2>
        <p>Contact us as soon as possible to request a change or cancellation. Requests are subject to preparation progress and any arrangements already confirmed. Where a payment has been made, contact us to agree an appropriate resolution.</p>
        <h2>Food and ingredient information</h2>
        <p>We take care when preparing food, but our kitchen handles common allergens and cannot promise that an item is free from cross-contact. Tell us about dietary needs before ordering so we can advise whether we can accommodate them.</p>
        <h2>Contact</h2>
        <p>Questions about these terms or an order? Call <a href="tel:+254708463334">+254 708 463 334</a> or email <a href="mailto:duncanmukidanyi@gmail.com">duncanmukidanyi@gmail.com</a>.</p>
        <Link className="legal-back" href="/#menu">Back to the menu</Link>
      </article>
    </main>
  );
}