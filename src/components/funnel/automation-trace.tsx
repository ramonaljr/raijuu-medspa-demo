"use client";

import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Play, RotateCcw, Send, Sparkles, Webhook } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

const TRACE_STEPS = [
  {
    id: "trigger",
    step: "01",
    label: "IG / Web Funnel Trigger",
    detail: "POST /webhook/solene-consult captured",
    latency: "0.2s",
  },
  {
    id: "score",
    step: "02",
    label: "AI Skin Fit Scoring",
    detail: "Goal, timeline & VIP LTV scored deterministically",
    latency: "0.6s",
  },
  {
    id: "pipeline",
    step: "03",
    label: "GHL VIP Pipeline",
    detail: "Contact upserted & placed in Kanban stage",
    latency: "0.9s",
  },
  {
    id: "slack",
    step: "04",
    label: "Concierge Slack Alert",
    detail: "#solene-vip-concierge pinged with summary card",
    latency: "1.1s",
  },
  {
    id: "sms",
    step: "05",
    label: "Instant SMS & Pre-Care Guide",
    detail: "Two-way SMS + calm prep card dispatched in 31s SLA",
    latency: "1.4s",
  },
] as const;

interface AutomationTraceProps {
  payload: Record<string, unknown>;
  smsText: string;
  guestName?: string;
  autoPlay?: boolean;
  compact?: boolean;
}

export function AutomationTrace({
  payload,
  smsText,
  guestName = "Guest",
  autoPlay = true,
  compact = false,
}: AutomationTraceProps) {
  const rawReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [runId, setRunId] = useState(0);
  const [activeIndex, setActiveIndex] = useState<number>(autoPlay ? 0 : TRACE_STEPS.length);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const reducedMotion = mounted && Boolean(rawReducedMotion);
  const formattedJson = useMemo(() => JSON.stringify(payload, null, 2), [payload]);

  useEffect(() => {
    if (!autoPlay && runId === 0) {
      setActiveIndex(TRACE_STEPS.length);
      return;
    }

    if (reducedMotion) {
      setActiveIndex(TRACE_STEPS.length);
      return;
    }

    setActiveIndex(0);
    // 4-second total replayable trace across 5 steps (800ms intervals)
    const timers: number[] = [];
    for (let i = 1; i <= TRACE_STEPS.length; i += 1) {
      const id = window.setTimeout(() => {
        setActiveIndex(i);
      }, i * 760);
      timers.push(id);
    }

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [runId, autoPlay, reducedMotion]);

  async function handleCopyJson() {
    try {
      await navigator.clipboard.writeText(formattedJson);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  function handleReplay() {
    setRunId((n) => n + 1);
  }

  const isComplete = activeIndex >= TRACE_STEPS.length;

  return (
    <div className="rounded-3xl border border-white/12 bg-evergreen-card/95 p-5 shadow-2xl shadow-black/25 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-coral/20 text-peach">
            <Webhook className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-peach">
              Live Automation Trace
            </p>
            <h4 className="text-sm font-semibold text-pure">
              {isComplete ? "5 / 5 Nodes Executed · 3.8s Simulated" : `Executing Node ${Math.min(activeIndex + 1, 5)} / 5...`}
            </h4>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReplay}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-evergreen-elevated px-3.5 py-1.5 text-xs font-semibold text-pure transition-colors hover:border-coral hover:bg-coral"
        >
          {isComplete ? (
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          Replay Trace
        </button>
      </div>

      {/* Progress Hairline */}
      <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-coral via-[#f47a5b] to-peach"
          initial={false}
          animate={{ width: `${Math.min(100, (activeIndex / TRACE_STEPS.length) * 100)}%` }}
          transition={reducedMotion ? { duration: 0 } : { duration: 0.45, ease: "easeOut" }}
        />
      </div>

      {/* 5-step Timeline */}
      <div className={`mt-5 grid gap-2.5 ${compact ? "sm:grid-cols-5" : "lg:grid-cols-5"}`}>
        {TRACE_STEPS.map((item, idx) => {
          const done = activeIndex > idx;
          const active = activeIndex === idx;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-3 transition-colors ${
                done
                  ? "border-coral/45 bg-coral/12"
                  : active
                    ? "border-peach/70 bg-evergreen-elevated"
                    : "border-white/10 bg-white/[0.03]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-semibold tracking-[0.12em] text-peach">
                  {item.step}
                </span>
                <span
                  className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${
                    done
                      ? "bg-coral text-pure"
                      : active
                        ? "animate-pulse bg-peach text-evergreen"
                        : "bg-white/10 text-white/40"
                  }`}
                >
                  {done ? <Check className="h-3 w-3" aria-hidden="true" /> : item.latency.replace("s", "")}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold leading-snug text-pure">
                {item.label}
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted-inverse">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      {/* Bottom Split: SMS Mockup + Copyable Webhook JSON */}
      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        {/* Evergreen + Coral SMS Mockup */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-evergreen p-4 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-coral text-[11px] font-bold text-pure">
                S
              </span>
              <div>
                <p className="text-xs font-semibold text-pure">Solene Concierge SMS</p>
                <p className="font-mono text-[10px] text-muted-inverse">
                  To: {guestName} · Automated
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-coral/20 px-2 py-0.5 font-mono text-[10px] font-medium text-peach">
              <Sparkles className="h-2.5 w-2.5" aria-hidden="true" />
              31s SLA
            </span>
          </div>

          <div className="mt-4 flex-1 space-y-2.5">
            <motion.div
              key={`${runId}-sms`}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: reducedMotion ? 0 : 0.25 }}
              className="rounded-2xl rounded-tl-sm bg-peach px-4 py-3 text-[13px] leading-relaxed text-evergreen shadow-sm"
            >
              {smsText}
            </motion.div>
            <div className="flex items-center justify-end gap-1.5 text-[10px] font-medium text-muted-inverse">
              <Send className="h-3 w-3 text-coral" aria-hidden="true" />
              Delivered (Simulated · No real SMS sent)
            </div>
          </div>
        </div>

        {/* Copyable JSON Payload */}
        <div className="flex flex-col rounded-2xl border border-white/10 bg-[#061814] p-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-peach">
              GHL / n8n Webhook Payload (JSON)
            </span>
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[10px] font-medium text-pure transition-colors hover:border-coral hover:bg-coral/20"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-peach" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="mt-3 max-h-56 overflow-auto font-mono text-[11px] leading-relaxed text-[#D8ECE5]">
            {formattedJson}
          </pre>
        </div>
      </div>
    </div>
  );
}
