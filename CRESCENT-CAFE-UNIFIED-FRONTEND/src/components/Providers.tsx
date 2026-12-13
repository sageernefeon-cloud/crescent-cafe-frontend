"use client";
import React from "react";
import { AuthProvider } from "@/lib/auth";
import { CartProvider } from "@/lib/cart";
import { RealtimeBridge } from "@/lib/realtime";
import { DialogProvider } from "@/lib/dialogs";

export function Providers({ children }: { children: React.ReactNode }) {
  return <AuthProvider><CartProvider><DialogProvider><RealtimeBridge />{children}</DialogProvider></CartProvider></AuthProvider>;
}

// Inside the Android app, open WhatsApp and Google Maps links without a new tab.
if (typeof window !== "undefined" && navigator.userAgent.includes("CrescentCafeApp")) {
  document.addEventListener("click", (event) => {
    const link = (event.target as Element | null)?.closest?.('a[target="_blank"]');
    if (!link) return;
    const host = new URL((link as HTMLAnchorElement).href).hostname;
    if (host === "wa.me" || host === "www.google.com") link.removeAttribute("target");
  }, true);
}

// PRO-TAP: light vibration on taps; marks the Android app so browser-only controls can be hidden.
if (typeof document !== "undefined") {
  if (navigator.userAgent.includes("CrescentCafeApp")) document.documentElement.classList.add("in-app");
  document.addEventListener("click", (event) => {
    const el = (event.target as Element | null)?.closest?.("button, .gold-button, .small-button, .bottom-nav a, .mobile-portal-nav a");
    if (el && !el.matches(":disabled")) navigator.vibrate?.(6);
  }, true);
}
