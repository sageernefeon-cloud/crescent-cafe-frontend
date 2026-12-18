import React from "react";
import Link from "next/link";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="container" style={{ paddingTop: 32, paddingBottom: 56, maxWidth: 820 }}>
      <style>{".legal h2{margin:28px 0 8px;font-size:20px}.legal p,.legal li{line-height:1.7}.legal ul{padding-left:22px;margin:8px 0}"}</style>
      <h1>{title}</h1>
      <p style={{ opacity: 0.7 }}>Last updated: {updated}</p>
      <div className="legal">{children}</div>
      <p style={{ marginTop: 36 }}><Link href="/login">Back to Crescent Cafe</Link></p>
    </div>
  );
}