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

// Admin and rider: ripple and a short vibration on every tap.
if (typeof document !== "undefined") {
  document.addEventListener("click", (event) => {
    const el = (event.target as Element | null)?.closest?.(".portal-layout :is(button,a.small-button,.mobile-portal-nav a,.more-grid a)") as HTMLElement | null;
    if (!el || el.matches(":disabled, .icon-button") || getComputedStyle(el).position === "static") return;
    navigator.vibrate?.(8);
    const box = el.getBoundingClientRect();
    const size = Math.max(box.width, box.height) * 2;
    const ink = document.createElement("span");
    ink.className = "tap-ink";
    ink.style.width = ink.style.height = `${size}px`;
    ink.style.left = `${(event.clientX || box.left + box.width / 2) - box.left - size / 2}px`;
    ink.style.top = `${(event.clientY || box.top + box.height / 2) - box.top - size / 2}px`;
    el.appendChild(ink);
    setTimeout(() => ink.remove(), 550);
  }, true);
}

// CUSTOMER-TAP: ripple and a short vibration on customer screens.
if (typeof document !== "undefined") {
  document.addEventListener("click", (event) => {
    if (document.querySelector(".portal-layout")) return;
    const el = (event.target as Element | null)?.closest?.(".gold-button, .outline-button, .small-button, .chip, .add-button") as HTMLElement | null;
    if (!el || el.matches(":disabled")) return;
    navigator.vibrate?.(8);
    if (getComputedStyle(el).position === "static") return;
    const box = el.getBoundingClientRect();
    const size = Math.max(box.width, box.height) * 2;
    const ink = document.createElement("span");
    ink.className = "tap-ink";
    ink.style.width = ink.style.height = `${size}px`;
    ink.style.left = `${(event.clientX || box.left + box.width / 2) - box.left - size / 2}px`;
    ink.style.top = `${(event.clientY || box.top + box.height / 2) - box.top - size / 2}px`;
    el.appendChild(ink);
    setTimeout(() => ink.remove(), 550);
  }, true);
}
