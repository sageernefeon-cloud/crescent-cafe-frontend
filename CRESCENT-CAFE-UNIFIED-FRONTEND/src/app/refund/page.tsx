import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: "Refund and Cancellation | Crescent Cafe" };
export default function RefundPage() {
  return (
    <LegalPage title="Refund and Cancellation Policy" updated="18 December 2026">
      <p>We want you to be happy with every order. This page explains how cancellations and refunds work at Crescent Cafe.</p>

      <h2>Cancelling an order</h2>
      <p>You can cancel an order before the kitchen starts preparing it. Once preparation has started, we may not be able to cancel it.</p>

      <h2>When you get a refund</h2>
      <ul>
        <li>We cancel your order, or an item is unavailable.</li>
        <li>Your payment was deducted but the order was not placed, or you were charged twice.</li>
        <li>Your order is wrong, missing items, or has a quality problem. Please tell us as soon as possible, ideally within 24 hours, with your order number.</li>
      </ul>

      <h2>How refunds are paid</h2>
      <p>Refunds for online payments go back to the same payment method you used. They usually reach you within 5 to 7 working days, depending on your bank or payment app. For orders paid in cash, we will settle the amount at the counter.</p>

      <h2>Contact us</h2>
      <p>For a refund or cancellation question, use the support chat in the app or email us at support@nefeon.site with your order number.</p>
    </LegalPage>
  );
}