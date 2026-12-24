"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FunnelFlow, type BookedSlotPayload } from "@/components/funnel/funnel-flow";
import { CRM_LOOK, CrmDashboard } from "@/components/funnel/crm-dashboard";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/solene-data";
import { ingestLiveLead } from "@/components/crm/adapters";
import {
  EmbedModeBridge,
  attributionTags,
  attributionValues,
  captureUtmAttribution,
  formatAttributionSource,
  readUtmAttribution,
  useEmbedMode,
} from "@/components/crm/funnel";
import type { CalendarEvent, ObjectRecord } from "@/components/crm/types";

type WorkspaceView = "funnel" | "crm";

type LeadWithSlotMeta = CrmLead & {
  bookedSlotStart?: string;
  bookedSlotEnd?: string;
  bookedResource?: string;
};

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const embed = useEmbedMode();
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialGoal = searchParams.get("goal") ?? undefined;
  const initialVip =
    searchParams.get("vip") === "1" || searchParams.get("vip") === "true";

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel",
  );
  const [leads, setLeads] = useState<LeadWithSlotMeta[]>(CRM_INITIAL_LEADS);
  const leadsRef = useRef<LeadWithSlotMeta[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    CRM_INITIAL_LEADS[0].id,
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    leadsRef.current = leads;
  }, [leads]);

  useEffect(() => {
    setMounted(true);
    captureUtmAttribution();
  }, []);

  useEffect(() => {
    if (initialViewParam === "crm") {
      setView("crm");
    }
  }, [initialViewParam]);

  const activeView: WorkspaceView = embed ? "funnel" : view;
  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const handleLeadSubmitted = useCallback((lead: CrmLead) => {
    const utm = readUtmAttribution();
    const source = formatAttributionSource(lead.source, utm);
    const tags = attributionTags(utm);
    const values = {
      plan: lead.planLabel,
      savings: lead.estSavings,
      ...attributionValues(utm),
    };
    const attributedLead: LeadWithSlotMeta = { ...lead, source };

    setLeads((prev) => [attributedLead, ...prev]);
    setSelectedLeadId(lead.id);
    setNewBadgeCount((n) => n + 1);
    void ingestLiveLead(
      {
        id: lead.id,
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        title: lead.treatmentInterest,
        value: lead.lifetimeValue,
        score: lead.score,
        stage: lead.stage,
        source,
        age: lead.createdAt,
        ...(lead.consultSlot ? { slot: lead.consultSlot } : {}),
        ...(tags.length > 0 ? { tags } : {}),
        values,
        messages: lead.messages.map((m) => ({
          id: m.id,
          role:
            m.sender === "guest" ? "in" : m.sender === "studio" ? "out" : "auto",
          text: m.text,
          time: m.time,
        })),
        live: true,
      },
      CRM_LOOK.basePath,
    );
  }, []);

  const handleSlotBooked = useCallback(
    (leadId: string, slot: BookedSlotPayload | string, smsText: string) => {
      const slotLabel = typeof slot === "string" ? slot : slot.label;
      const slotStart = typeof slot === "string" ? undefined : slot.start;
      const slotEnd = typeof slot === "string" ? undefined : slot.end;
      const slotResource = typeof slot === "string" ? undefined : slot.resource;
      const msgId = `${leadId}-slot-${Date.now()}`;

      const existing = leadsRef.current.find((l) => l.id === leadId);
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                stage: "consult-booked",
                consultSlot: slotLabel,
                ...(slotStart ? { bookedSlotStart: slotStart } : {}),
                ...(slotEnd ? { bookedSlotEnd: slotEnd } : {}),
                ...(slotResource ? { bookedResource: slotResource } : {}),
                messages: [
                  ...lead.messages,
                  {
                    id: msgId,
                    sender: "ai",
                    text: smsText,
                    time: "Just now",
                  },
                ],
              }
            : lead,
        ),
      );
      setSelectedLeadId(leadId);

      const fallbackStart = new Date(Date.now() + 86_400_000);
      fallbackStart.setHours(10, 0, 0, 0);
      const startIso = slotStart ?? fallbackStart.toISOString();
      const endIso =
        slotEnd ?? new Date(fallbackStart.getTime() + 45 * 60_000).toISOString();
      const sessionId = `rec-funnel-sessions-${leadId}-0`;
      const isVip = existing?.planLabel === "VIP Glow Membership";
      const membershipId = isVip
        ? `rec-funnel-memberships-${leadId}-0`
        : undefined;
      const provider = slotResource || "Elena Chen";
      const records: ObjectRecord[] = [];
      if (membershipId) {
        records.push({
          id: membershipId,
          object: "memberships",
          dealId: leadId,
          values: {
            name: "VIP Glow",
            status: "Trial",
            monthly: 289,
            credits: 1,
          },
        });
      }
      records.push({
        id: sessionId,
        object: "sessions",
        dealId: leadId,
        ...(membershipId ? { relations: { membership: membershipId } } : {}),
        values: {
          name: existing?.treatmentInterest ?? "Skin Consultation",
          status: "Booked",
          visit: 1,
          area: "Full face",
          provider,
          ...(membershipId ? { membership: membershipId } : {}),
          date: startIso.slice(0, 10),
        },
      });
      const event: CalendarEvent = {
        id: `evt-funnel-${leadId}`,
        title: `${existing?.name ?? "Guest"} — ${existing?.treatmentInterest ?? "Skin Consultation"} Consult`,
        start: startIso,
        end: endIso,
        dealId: leadId,
        recordId: sessionId,
        objectId: "sessions",
        resource: provider,
        status: "confirmed",
        notes: `Booked via funnel: ${slotLabel}`,
      };

      void ingestLiveLead(
        {
          id: leadId,
          stage: "consult-booked",
          slot: slotLabel,
          ...(existing
            ? {
                name: existing.name,
                email: existing.email,
                phone: existing.phone,
                title: existing.treatmentInterest,
                value: existing.lifetimeValue,
                score: existing.score,
                source: existing.source,
                messages: [
                  ...existing.messages.map((m) => ({
                    id: m.id,
                    role: (m.sender === "guest"
                      ? "in"
                      : m.sender === "studio"
                        ? "out"
                        : "auto") as "in" | "out" | "auto",
                    text: m.text,
                    time: m.time,
                  })),
                  {
                    id: msgId,
                    role: "auto" as const,
                    text: smsText,
                    time: "Just now",
                  },
                ],
              }
            : {}),
          live: true,
        },
        CRM_LOOK.basePath,
        { update: true, event, records },
      );
    },
    [],
  );

  function switchView(nextView: WorkspaceView, focusLeadId?: string) {
    setView(nextView);
    if (focusLeadId) {
      setSelectedLeadId(focusLeadId);
    }
    if (nextView === "crm") {
      setNewBadgeCount(0);
    }
  }

  return (
    <div className="space-y-8">
      <EmbedModeBridge />

      {/* Header + Spring layoutId Perspective Switcher */}
      <div
        data-funnel-chrome
        className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
      >
        <div data-hide-in-crm>
          <h1 className="mt-2 font-medium tracking-[-0.035em] text-4xl leading-[1.05] text-pure sm:text-5xl">
            Book a skin consultation, then see it in the CRM.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-inverse">
            Fill in the form as a guest. Your request shows up in the MedSpa CRM
            tab.
          </p>
        </div>

        {/* Spring layoutId Switcher */}
        {!embed && (
          <div
            role="tablist"
            aria-label="Perspective switcher"
            className="inline-flex w-fit items-center sm:shrink-0 gap-1 rounded-full border border-white/15 bg-evergreen-elevated/90 p-1.5 shadow-xl shadow-black/25"
          >
            <button
              role="tab"
              type="button"
              aria-selected={activeView === "funnel"}
              onClick={() => switchView("funnel")}
              className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                activeView === "funnel"
                  ? "text-evergreen"
                  : "text-white/75 hover:text-pure"
              }`}
            >
              {activeView === "funnel" && (
                <motion.span
                  layoutId="perspective-pill"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-peach shadow-md"
                />
              )}
              <Sparkles
                className="relative z-10 h-3.5 w-3.5 text-coral-light"
                aria-hidden="true"
              />
              <span className="relative z-10">Guest Consult Funnel</span>
            </button>

            <button
              role="tab"
              type="button"
              aria-selected={activeView === "crm"}
              onClick={() => switchView("crm")}
              className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
                activeView === "crm"
                  ? "text-pure"
                  : "text-white/75 hover:text-pure"
              }`}
            >
              {activeView === "crm" && (
                <motion.span
                  layoutId="perspective-pill"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 32 }
                  }
                  className="absolute inset-0 rounded-full bg-coral shadow-md shadow-coral/30"
                />
              )}
              <LayoutDashboard
                className="relative z-10 h-3.5 w-3.5"
                aria-hidden="true"
              />
              <span className="relative z-10">MedSpa CRM</span>
              {newBadgeCount > 0 && (
                <span className="relative z-10 ml-0.5 inline-flex items-center rounded-full bg-coral px-2 py-0.5 font-mono text-[12px] font-bold text-pure">
                  +{newBadgeCount} New
                </span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Active Workspace — FunnelFlow stays mounted so switching tabs preserves state */}
      <div className={activeView === "funnel" ? "block" : "hidden"}>
        <FunnelFlow
          initialGoal={initialGoal}
          initialVip={initialVip}
          onLeadSubmitted={handleLeadSubmitted}
          onSlotBooked={handleSlotBooked}
          onOpenCrm={(leadId) => switchView("crm", leadId)}
        />
      </div>

      {!embed && activeView === "crm" && (
        <div>
          <CrmDashboard
            leads={leads}
            focusedLeadId={selectedLeadId}
            onOpenFunnel={() => switchView("funnel")}
          />
        </div>
      )}
    </div>
  );
}
