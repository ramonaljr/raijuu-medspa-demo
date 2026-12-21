import { PremiumShell } from "@/components/premium/premium-shell";
import { PremiumNav } from "@/components/premium/premium-nav";
import { HeroGlow } from "@/components/premium/hero-glow";
import { TreatmentsCoral } from "@/components/premium/treatments-coral";
import { ProtocolMatcher } from "@/components/premium/protocol-matcher";
import { RitualPractitioners } from "@/components/premium/ritual-practitioners";
import { ReviewsVisit } from "@/components/premium/reviews-visit";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroGlow />
        <TreatmentsCoral />
        <ProtocolMatcher />
        <RitualPractitioners />
        <ReviewsVisit />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
