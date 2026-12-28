import type { Metadata } from "next";
import { HealingConfirmation } from "@/components/confirmation/HealingConfirmation";

export const metadata: Metadata = {
  title: "Thank You | Sherry Chang",
  robots: { index: false },
};

export default function HealingConfirmationPage() {
  return (
    <main className="flex-1">
      <HealingConfirmation />
    </main>
  );
}
