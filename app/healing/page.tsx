import type { Metadata } from "next";
import { HealingHero } from "@/components/healing/HealingHero";
import { HealingIntro } from "@/components/healing/HealingIntro";
import { HowItWorks } from "@/components/healing/HowItWorks";
import { MeetSherry } from "@/components/healing/MeetSherry";

export const metadata: Metadata = {
  title: "Healing | Sherry Chang",
};

export default function HealingPage() {
  return (
    <main className="flex-1">
      <HealingHero />
      <HealingIntro />
      <HowItWorks />
      <MeetSherry />
    </main>
  );
}
