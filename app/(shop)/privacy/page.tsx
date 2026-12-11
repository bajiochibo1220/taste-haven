import Link from "next/link";
import StoreHeader from "@/components/StoreHeader";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn how Taste Haven collects, uses and protects customer information and payment-related data.",
};

export default function PrivacyPage() {
  return (
    <main className="storefront legal-page">
      <div className="announcement">Nairobi-made · Freshly prepared · Ready to share</div>
      <StoreHeader />
      <article className="legal-content">
        <p className="eyebrow">Your information, handled with care</p>
        <h1>Privacy Policy</h1>
        <p className="legal-updated">Last updated: December 11, 2026</p>
        <p>This policy explains what Taste Haven Bites & Food collects when you use this website, why we use it and the choices available to you.</p>
        <h2>Information you provide</h2>
        <p>When you place an order, we collect your name, mobile number, selected items and any pickup or delivery details you provide. When you send an enquiry, we collect your phone number, message and preferred contact method.</p>
        <h2>How we use it</h2>
        <ul>
          <li>To prepare, confirm and fulfil orders and catering requests.</li>
          <li>To send payment requests and reconcile payment results.</li>
          <li>To respond to questions and contact you using the method you selected.</li>
          <li>To protect the service from spam and misuse.</li>
        </ul>
        <h2>Payments and service providers</h2>
        <p>M-Pesa payments are processed by Safaricom Daraja. The payment request uses the phone number and order amount you submit. Your M-Pesa PIN is entered only on your phone through Safaricom; it is never collected by this website. We do not store card or M-Pesa PIN details.</p>
        <h2>Retention and security</h2>
        <p>Order and enquiry records are retained for business operations and record-keeping. We use reasonable safeguards to protect them, but no internet service can guarantee absolute security. Do not send passwords, payment PINs or other secrets in an enquiry.</p>
        <h2>Your choices</h2>
        <p>You may contact us to request access to, correction of or deletion of personal information, subject to records we must retain for legitimate business or legal reasons.</p>
        <h2>Contact</h2>
        <p>For privacy questions, call <a href="tel:+254708463334">+254 708 463 334</a> or email <a href="mailto:duncanmukidanyi@gmail.com">duncanmukidanyi@gmail.com</a>.</p>
        <Link className="legal-back" href="/#menu">Back to the menu</Link>
      </article>
    </main>
  );
}