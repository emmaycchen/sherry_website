import type { Metadata } from "next";
import { TourConfirmation } from "@/components/confirmation/TourConfirmation";

export const metadata: Metadata = {
  title: "Thank You | Sherry Chang",
  robots: { index: false },
};

export default function TourConfirmationPage() {
  return (
    <main className="flex-1">
      <TourConfirmation />
    </main>
  );
}
