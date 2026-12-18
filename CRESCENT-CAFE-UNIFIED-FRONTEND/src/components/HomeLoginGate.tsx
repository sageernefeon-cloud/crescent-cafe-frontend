"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";

/** Home page is for signed-in users only. Signed-out visitors go straight to the login page. */
export function HomeLoginGate({ children }: { children: React.ReactNode }) {
  const { ready, token } = useAuth();
  const router = useRouter();
  useEffect(() => { if (ready && !token) router.replace("/login"); }, [ready, token, router]);
  if (!ready || !token) return null;
  return <>{children}</>;
}