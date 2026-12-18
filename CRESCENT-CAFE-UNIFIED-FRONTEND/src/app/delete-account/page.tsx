import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { DeleteAccount } from "@/components/DeleteAccount";
export const metadata: Metadata = { title: "Delete account | Crescent Cafe" };
export default function DeleteAccountPage() {
  return (
    <LegalPage title="Delete your account" updated="18 December 2026">
      <DeleteAccount email="support@nefeon.site" />
    </LegalPage>
  );
}