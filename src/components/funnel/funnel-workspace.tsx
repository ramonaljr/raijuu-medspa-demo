"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import { CRM_INITIAL_LEADS, type CrmLead } from "@/lib/solene-data";
import { ingestLiveLead } from "@/components/crm/adapters";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialGoal = searchParams.get("goal") ?? undefined;
  const initialVip =
    searchParams.get("vip") === "1" || searchParams.get("vip") === "true";

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel",
  );
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(
    CRM_INITIAL_LEADS[0].id,
  );
  const [newBadgeCount, setNewBadgeCount] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (initialViewParam === "crm") {
      setView("crm");
    }
  }, [initialViewParam]);

  const reducedMotion = mounted && Boolean(rawReducedMotion);

  const handleLeadSubmitted = useCallback((lead: CrmLead) => {
    setLeads((prev) => [lead, ...prev]);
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
        source: lead.source,
        age: lead.createdAt,
        ...(lead.consultSlot ? { slot: lead.consultSlot } : {}),
        live: true,
      },
      "/medspa-demo",
    );
  }, []);

  const handleSlotBooked = useCallback(
    (leadId: string, slotLabel: string, smsText: string) => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                stage: "consult-booked",
                consultSlot: slotLabel,
                messages: [
                  ...lead.messages,
                  {
                    id: `${leadId}-slot-${Date.now()}`,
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
      {/* Header + Spring layoutId Perspective Switcher */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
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
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-fit items-center sm:shrink-0 gap-1 rounded-full border border-white/15 bg-evergreen-elevated/90 p-1.5 shadow-xl shadow-black/25"
        >
          <button
            role="tab"
            type="button"
            aria-selected={view === "funnel"}
            onClick={() => switchView("funnel")}
            className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              view === "funnel"
                ? "text-evergreen"
                : "text-white/75 hover:text-pure"
            }`}
          >
            {view === "funnel" && (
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
            aria-selected={view === "crm"}
            onClick={() => switchView("crm")}
            className={`relative inline-flex items-center gap-2 sm:whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              view === "crm" ? "text-pure" : "text-white/75 hover:text-pure"
            }`}
          >
            {view === "crm" && (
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
      </div>

      {/* Active Workspace */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.4 } }}
          exit={{ opacity: 0, y: -14, transition: { duration: 0.2 } }}
        >
          {view === "funnel" ? (
            <FunnelFlow
              initialGoal={initialGoal}
              initialVip={initialVip}
              onLeadSubmitted={handleLeadSubmitted}
              onSlotBooked={handleSlotBooked}
              onOpenCrm={(leadId) => switchView("crm", leadId)}
            />
          ) : (
            <CrmDashboard
              leads={leads}
              focusedLeadId={selectedLeadId}
              onOpenFunnel={() => switchView("funnel")}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
