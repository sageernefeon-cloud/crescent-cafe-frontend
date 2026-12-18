import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: "Terms and Conditions | Crescent Cafe" };
export default function TermsPage() {
  return (
    <LegalPage title="Terms and Conditions" updated="18 December 2026">
      <p>These terms apply when you use the Crescent Cafe website and app, operated by Nefeon Technology, Bengaluru, Karnataka, India. By using the service you agree to them.</p>

      <h2>Using the service</h2>
      <p>You can browse the menu, place orders for pickup, dining or delivery, pay online or at the counter where offered, and track your order. Please use the service only for lawful purposes and do not misuse it, attempt to break it, or place false orders.</p>

      <h2>Your account</h2>
      <p>Keep your sign-in details private. You are responsible for activity on your account. Please give correct contact and address details so we can reach you and deliver your order.</p>

      <h2>Orders and prices</h2>
      <p>Prices and availability are shown in the app and may change. An order is confirmed when we accept it. We may cancel or change an order if an item is unavailable, if there is a pricing error, or if we cannot deliver to your address, and we will refund any online payment for a cancelled order.</p>

      <h2>Payments</h2>
      <p>Online payments are processed securely by our payment partners. We do not store your card details. If a payment fails but money is deducted, it is normally returned to you automatically, see our Refund and Cancellation policy.</p>

      <h2>Delivery and timing</h2>
      <p>Preparation and delivery times shown are estimates and can change because of rush hours, weather or traffic.</p>

      <h2>Cancellations and refunds</h2>
      <p>Please read our Refund and Cancellation policy at /refund on this website.</p>

      <h2>Suspension</h2>
      <p>We may suspend or close an account that breaks these terms or is used for fraud or abuse.</p>

      <h2>Limit of liability</h2>
      <p>We work to keep the service running and our food safe, but we do not promise that the service will always be available or free from errors. To the extent the law allows, our liability for any claim is limited to the amount you paid for the order concerned.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction over any dispute.</p>

      <h2>Changes</h2>
      <p>We may update these terms. Using the service after a change means you accept the new terms.</p>

      <h2>Contact us</h2>
      <p>Questions about these terms? Email us at support@nefeon.site.</p>
    </LegalPage>
  );
}