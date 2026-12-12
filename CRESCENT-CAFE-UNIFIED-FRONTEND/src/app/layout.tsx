import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Crescent Cafe | Chats · Fast Food · Cafe",
  description: "Order your Crescent Cafe favourites, track your order and discover today's offers.",
  applicationName: "Crescent Cafe",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Crescent Cafe" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#fff8ec" };

// Start the TLS handshake with the API server while the page itself is still downloading (saves one round trip on the first call).
const apiOrigin = (() => { try { return new URL(process.env.NEXT_PUBLIC_API_URL || "").origin; } catch { return null; } })();

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>{apiOrigin && <><link rel="preconnect" href={apiOrigin} crossOrigin="anonymous" /><link rel="dns-prefetch" href={apiOrigin} /></>}</head>
      <body><Providers>{children}</Providers></body>
    </html>
  );
}
