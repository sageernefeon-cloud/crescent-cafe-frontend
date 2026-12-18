"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api, messageOf } from "@/lib/api";
import { useAuth } from "@/lib/auth";

export function DeleteAccount({ email }: { email: string }) {
  const { ready, token, role, logout } = useAuth();
  const router = useRouter();
  const [sure, setSure] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const remove = async () => {
    setBusy(true); setError("");
    try {
      await api("/customers/me", { method: "DELETE" });
      await logout();
      router.replace("/login");
    } catch (e) { setError(messageOf(e)); setBusy(false); }
  };

  if (!ready) return null;
  if (!token || role !== "customer") {
    return (
      <div>
        <p>To delete your Crescent Cafe account, sign in to your customer account and open this page again. You can also email us at {email} from the address linked to your account and we will delete it for you.</p>
        <p><Link className="gold-button" href="/login">Sign in</Link></p>
      </div>
    );
  }
  return (
    <div>
      <p>This will permanently delete your account. Your name, email, phone number, saved addresses and sign-in details are removed or anonymised, and you will be signed out on all devices. This cannot be undone.</p>
      <p>Order records are kept without your personal details, because we must keep them for accounting and tax purposes.</p>
      {!sure ? (
        <button type="button" className="small-button danger" onClick={() => setSure(true)}>Delete my account</button>
      ) : (
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <strong>Are you sure?</strong>
          <button type="button" className="small-button danger" disabled={busy} onClick={remove}>{busy ? "Deleting..." : "Yes, delete permanently"}</button>
          <button type="button" className="small-button" disabled={busy} onClick={() => setSure(false)}>Cancel</button>
        </div>
      )}
      {error && <p style={{ color: "#a33127", marginTop: 12 }}>{error}</p>}
    </div>
  );
}