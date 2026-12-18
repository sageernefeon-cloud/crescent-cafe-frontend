import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
export const metadata: Metadata = { title: "Privacy Policy | Crescent Cafe" };
export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="18 December 2026">
      <p>Crescent Cafe is operated by Nefeon Technology, Bengaluru, Karnataka, India. This policy explains what information we collect when you use our website and Android app to order food, why we collect it, and the choices you have.</p>

      <h2>Information we collect</h2>
      <ul>
        <li>Account details: your name, email address and phone number, or your Google account name, email and profile picture if you sign in with Google.</li>
        <li>Delivery addresses that you save.</li>
        <li>Orders and payment status, such as items, amount, payment method and payment reference. We never see or store your card number, UPI PIN or bank password. Online payments are handled by our payment partners.</li>
        <li>Device information: device model, app version, an install identifier and a push notification token, so we can send you order updates.</li>
        <li>Location, only if you allow it in your phone, to help you set a delivery address.</li>
        <li>Camera access, only if you allow it, to scan the QR code on a table.</li>
        <li>Messages you send to us through the in-app support chat.</li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To take, prepare, deliver and confirm your orders.</li>
        <li>To send order updates and important notifications.</li>
        <li>To give support and answer your messages.</li>
        <li>To keep the service secure and prevent fraud or misuse.</li>
        <li>To improve our menu, app and service.</li>
        <li>To send offers, only if you have chosen to receive them. You can turn this off at any time.</li>
      </ul>

      <h2>Who we share it with</h2>
      <ul>
        <li>Payment partners (Razorpay and Cashfree) to process your online payments.</li>
        <li>Google, for Google sign-in and Firebase push notifications.</li>
        <li>Our hosting and technology providers, who run our servers for us.</li>
        <li>Our delivery staff, who see your name, phone number and address for your order.</li>
        <li>Authorities, where the law requires it.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Security</h2>
      <p>Data is sent over secure HTTPS connections, and access to personal data is limited to people who need it to run the cafe.</p>

      <h2>How long we keep it</h2>
      <p>We keep your account details while your account is active. When you delete your account, your personal details are removed or anonymised. Order and payment records are kept without your personal details, because we must keep them for accounting and tax purposes.</p>

      <h2>Your choices</h2>
      <ul>
        <li>You can view and update your details in your Profile.</li>
        <li>You can delete your account at any time at /delete-account on this website.</li>
        <li>You can turn off location, camera and notification permissions in your phone settings.</li>
        <li>You can ask us for a copy of your data or ask for a correction by emailing us.</li>
      </ul>

      <h2>Children</h2>
      <p>Our service is not meant for children under 18 to use on their own. If you are under 18, please use it with a parent or guardian.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

      <h2>Contact us</h2>
      <p>Questions about privacy? Email us at support@nefeon.site.</p>
    </LegalPage>
  );
}