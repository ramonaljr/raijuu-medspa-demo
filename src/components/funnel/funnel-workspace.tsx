"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LayoutDashboard, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { FunnelFlow } from "@/components/funnel/funnel-flow";
import { CrmDashboard } from "@/components/funnel/crm-dashboard";
import {
  CRM_INITIAL_LEADS,
  CRM_SIMULATED_LEADS,
  CRM_STAGES,
  type CrmLead,
} from "@/lib/solene-data";

type WorkspaceView = "funnel" | "crm";

export function FunnelWorkspace() {
  const searchParams = useSearchParams();
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  const initialViewParam = searchParams.get("view");
  const initialGoal = searchParams.get("goal") ?? undefined;
  const initialVip = searchParams.get("vip") === "1" || searchParams.get("vip") === "true";

  const [view, setView] = useState<WorkspaceView>(
    initialViewParam === "crm" ? "crm" : "funnel"
  );
  const [leads, setLeads] = useState<CrmLead[]>(CRM_INITIAL_LEADS);
  const [selectedLeadId, setSelectedLeadId] = useState<string>(CRM_INITIAL_LEADS[0].id);
  const [newBadgeCount, setNewBadgeCount] = useState(0);
  const simCursorRef = useRef(0);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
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
            : lead
        )
      );
      setSelectedLeadId(leadId);
    },
    []
  );

  const handleAdvanceStage = useCallback((leadId: string) => {
    setLeads((prev) =>
      prev.map((lead) => {
        if (lead.id !== leadId) return lead;
        const idx = CRM_STAGES.findIndex((s) => s.id === lead.stage);
        if (idx < 0 || idx >= CRM_STAGES.length - 1) return lead;
        const nextStage = CRM_STAGES[idx + 1].id;
        return {
          ...lead,
          stage: nextStage,
          consultSlot:
            nextStage === "consult-booked" && !lead.consultSlot
              ? "Thu 11:00 AM · Concierge Hold"
              : nextStage === "vip-member"
                ? "VIP Active · Monthly Glow Credit"
                : lead.consultSlot,
        };
      })
    );
  }, []);

  const handleSimulateLead = useCallback((): CrmLead => {
    const template =
      CRM_SIMULATED_LEADS[simCursorRef.current % CRM_SIMULATED_LEADS.length];
    simCursorRef.current += 1;
    const newId = `sim-${Date.now()}-${simCursorRef.current}`;
    const lead: CrmLead = {
      ...template,
      id: newId,
      createdAt: "Just now",
      stage: "ig-lead",
      isLiveSubmission: true,
    };

    setLeads((prev) => [lead, ...prev]);
    setSelectedLeadId(newId);
    if (view !== "crm") {
      setNewBadgeCount((n) => n + 1);
    }

    // Auto-promote IG/Web Lead -> Consult Scored after 1.15s
    const timer = window.setTimeout(() => {
      setLeads((prev) =>
        prev.map((item) =>
          item.id === newId && item.stage === "ig-lead"
            ? { ...item, stage: "consult-scored" }
            : item
        )
      );
    }, 1150);
    timersRef.current.push(timer);

    return lead;
  }, [view]);

  const handleAppendMessage = useCallback(
    (leadId: string, sender: "guest" | "ai" | "studio", text: string) => {
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === leadId
            ? {
                ...lead,
                messages: [
                  ...lead.messages,
                  {
                    id: `${leadId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                    sender,
                    text,
                    time: "Just now",
                  },
                ],
              }
            : lead
        )
      );
    },
    []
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
        <div>
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-peach">
            Interactive Revenue &amp; Retention Engine
          </p>
          <h1 className="mt-2 font-serif text-4xl leading-[1.05] text-pure sm:text-5xl">
            {view === "funnel"
              ? "1:1 Skin Consultation & VIP Qualifier"
              : "MedSpa GHL CRM Command Center"}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-inverse">
            {view === "funnel"
              ? "Step through the guest-facing consultation qualifier below. Submitting pushes a live opportunity card, AI fit score, and pre-care SMS straight into the MedSpa GHL CRM tab."
              : "Inspect live funnel submissions, advance guests across the 4-stage pipeline, simulate incoming Instagram ad leads, and trigger instant AI SMS replies."}
          </p>
        </div>

        {/* Spring layoutId Switcher */}
        <div
          role="tablist"
          aria-label="Perspective switcher"
          className="inline-flex w-fit items-center gap-1 rounded-full border border-white/15 bg-evergreen-elevated/90 p-1.5 shadow-xl shadow-black/25"
        >
          <button
            role="tab"
            type="button"
            aria-selected={view === "funnel"}
            onClick={() => switchView("funnel")}
            className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
              view === "funnel" ? "text-evergreen" : "text-white/75 hover:text-pure"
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
            <Sparkles className="relative z-10 h-3.5 w-3.5 text-coral" aria-hidden="true" />
            <span className="relative z-10">Guest Consult Funnel</span>
          </button>

          <button
            role="tab"
            type="button"
            aria-selected={view === "crm"}
            onClick={() => switchView("crm")}
            className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors ${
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
            <LayoutDashboard className="relative z-10 h-3.5 w-3.5" aria-hidden="true" />
            <span className="relative z-10">MedSpa GHL CRM</span>
            {newBadgeCount > 0 && (
              <span className="relative z-10 ml-0.5 inline-flex items-center rounded-full bg-coral px-2 py-0.5 font-mono text-[10px] font-bold text-pure">
                +{newBadgeCount} New
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Active Workspace */}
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
          selectedLeadId={selectedLeadId}
          onSelectLead={setSelectedLeadId}
          onAdvanceStage={handleAdvanceStage}
          onSimulateLead={handleSimulateLead}
          onAppendMessage={handleAppendMessage}
        />
      )}
    </div>
  );
}
