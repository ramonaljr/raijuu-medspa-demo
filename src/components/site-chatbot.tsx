"use client";

import { usePathname } from "next/navigation";
import { DemoChatbot, type DemoChatbotConfig } from "@/components/crm/chatbot";

const CONFIG: DemoChatbotConfig = {
  brand: "Solene Aesthetics",
  basePath: "/medspa-demo",
  assistantName: "Camille",
  roleLabel: "Concierge AI",
  launcherLabel: "Ask Camille",
  headline: "Your skin plan, without the guesswork.",
  greeting:
    "I'm Camille, Solene's concierge. Ask about treatments, pricing, VIP Glow or downtime, or I can point you to a 1:1 consult.",
  placeholder: "Ask about treatments, pricing or downtime…",
  accent: "#f2583b",
  launcherBg: "#0a1d19",
  funnelCta: { label: "Start your skin consult", href: "/funnel" },
  suggestions: [
    {
      prompt: "What does Botox-style softening cost?",
      reply:
        "Wrinkle relaxers are $14 per unit ($12 for VIP Glow members), and our Neuromodulators & Balance visits start from $380 with a complimentary 14-day refinement check. We micro-dose so you still move naturally.",
      followUps: ["How does VIP Glow work?", "Is there downtime?"],
      action: { label: "Build my plan", href: "/funnel" },
    },
    {
      prompt: "Which treatment is right for me?",
      reply:
        "It depends on your goal. Tone and sun spots point to BBL light, texture and firmness to SkinPen or boosters, soft expression lines to neuromodulators, and dull or reactive skin to a clinical facial. The consult funnel matches you in about a minute.",
      followUps: ["Tell me about downtime", "How do I book?"],
      action: { label: "Match my goal", href: "/funnel" },
    },
    {
      prompt: "How does VIP Glow Membership work?",
      reply:
        "VIP Glow is a predictable monthly credit that banks toward treatments. It unlocks about 15–18% preferred pricing, priority Thursday and Saturday consult blocks and a complimentary annual VISIA 3D skin analysis. Plans run roughly $119–$189 a month depending on your goal.",
      followUps: ["See pricing", "Where are you located?"],
      action: { label: "Compare plans", href: "/funnel" },
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: [
        "price", "pricing", "cost", "how much", "rates", "package", "packages",
        "budget", "afford", "per unit", "financing", "payment",
      ],
      reply:
        "Popular pricing: wrinkle relaxer $14/unit, lip filler $650, cheek and jaw contour $750, tear trough $700, skin booster $450 and masseter slimming $450. VIP Glow members save roughly 15–18%. Treatment menus start from $245 for facials and $380 for neuromodulators.",
      followUps: ["How does VIP Glow work?", "What are the treatments?"],
      action: { label: "Get my plan estimate", href: "/funnel" },
    },
    {
      id: "treatments",
      keywords: [
        "treatment", "treatments", "service", "services", "botox", "neuromodulator",
        "filler", "laser", "bbl", "microneedling", "skinpen", "facial", "wellness",
        "collagen", "menu", "offer",
      ],
      reply:
        "We offer five categories: Neuromodulators (from $380), Skin & Collagen Boosters (from $690/session), Laser & Light Therapy (from $540/session), Signature Clinical Facials (from $245) and Cellular Wellness Rituals (from $295). Every plan starts with a consult.",
      followUps: ["Is there downtime?", "How much does it cost?"],
      action: { label: "Find my treatment", href: "/funnel" },
    },
    {
      id: "booking",
      keywords: [
        "book", "booking", "appointment", "schedule", "availability", "available",
        "consult", "consultation", "reserve", "new guest", "first visit", "first time",
        "slot", "opening",
      ],
      reply:
        "New to medical aesthetics? Start with a relaxed 1:1 Skin Consult with VISIA 3D mapping, with no obligation to treat the same day. Most guests leave with a 3–12 month roadmap and clear pricing. We're accepting new guests now.",
      followUps: ["Where are you located?", "Can I call someone?"],
      action: { label: "Request a consult", href: "/funnel" },
    },
    {
      id: "location",
      keywords: [
        "where", "location", "locations", "address", "hours", "open", "close",
        "scottsdale", "austin", "directions", "parking", "near",
      ],
      reply:
        "We have two studios: 7140 E. Camelback Rd, Suite 180 in Scottsdale, and 1408 S. Congress Ave, Suite 220 in Austin. Hours are Tue–Sat, 9 AM – 6 PM.",
      followUps: ["How do I book?", "Can I call someone?"],
    },
    {
      id: "vip-downtime",
      keywords: [
        "vip", "membership", "member", "glow", "downtime", "recovery", "heal",
        "swelling", "bruise", "redness", "how long", "last", "results", "side effects",
      ],
      reply:
        "Facials, wellness rituals and neuromodulators have zero social downtime. BBL brings mild warmth for hours and pigment darkening for 3–5 days, and microneedling a 24–48 hour rosy flush. VIP Glow adds monthly credit and about 15–18% off, so it suits regular visits.",
      followUps: ["What does VIP cost?", "Book a consult"],
      action: { label: "Compare single visit vs VIP", href: "/funnel" },
    },
    {
      id: "human",
      keywords: [
        "human", "person", "call", "phone", "number", "speak", "talk", "text",
        "email", "contact", "concierge", "real person", "staff", "agent",
      ],
      reply:
        "Happy to connect you with the team. Call (480) 555-0192 or email concierge@solene-demo.example during studio hours, Tue–Sat 9 AM – 6 PM. This is a concept demo, so no real calls or messages are placed.",
      followUps: ["How do I book?", "Where are you located?"],
    },
  ],
  fallbackReply:
    "I can help with treatments, pricing, VIP Glow, downtime, booking and locations. Try asking something like “How much is lip filler?” or “What's the downtime for BBL?”, or start the consult funnel and I'll match you to a plan.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={CONFIG} pathname={pathname} />;
}
