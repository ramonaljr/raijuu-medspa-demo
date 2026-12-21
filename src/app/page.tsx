import { PremiumShell } from "@/components/premium/premium-shell";
import { PremiumNav } from "@/components/premium/premium-nav";
import { HeroGlow } from "@/components/premium/hero-glow";
import { TreatmentsCoral } from "@/components/premium/treatments-coral";
import { ExperienceResults } from "@/components/premium/experience-results";
import { EditorialSheet } from "@/components/premium/editorial-sheet";
import { ClosingSpirograph } from "@/components/premium/closing-spirograph";
import { SiteFooter } from "@/components/site-footer";

export default function HomePage() {
  return (
    <PremiumShell>
      <PremiumNav />
      <main>
        <HeroGlow />
        <TreatmentsCoral />
        <ExperienceResults />
        <EditorialSheet />
        <ClosingSpirograph />
      </main>
      <SiteFooter tone="dark" />
    </PremiumShell>
  );
}
