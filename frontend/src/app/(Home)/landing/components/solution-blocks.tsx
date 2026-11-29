import { FiPhoneCall } from "react-icons/fi";

import type { PageContent } from "@/content";
import { cn } from "@/lib/utils";

import { ICONS } from "./icons";

type Solutions = PageContent["solutions"];

/** Knowledge → agent → conversation → next step diagram. */
export function AgentFlow({ agents }: { agents: Solutions["agents"] }) {
  return (
    <div>
            <span className="mb-5 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              {agents.flowLabel}
            </span>
            <ol className="relative flex flex-col gap-3">
              <span
                aria-hidden="true"
                className="absolute top-8 bottom-8 left-[1.65rem] w-px bg-primary/25"
              />
              {agents.flow.map((step, i) => {
                const Icon = ICONS[step.icon] ?? ICONS.globe;
                const chips = step.detail.split(" · ");
                return (
                  <li
                    key={`${step.title}-${i}`}
                    className={cn(
                      "relative flex items-center gap-4 rounded-2xl border p-3.5 transition-transform duration-300 hover:translate-x-1",
                      step.emphasis
                        ? "border-primary/40 bg-card shadow-md"
                        : "border-primary/10 bg-card/70",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
                        step.emphasis
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary",
                      )}
                    >
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <strong className="block text-base font-semibold text-foreground">
                        {step.title}
                      </strong>
                      {chips.length > 1 ? (
                        <div className="mt-1.5 flex flex-wrap gap-1.5">
                          {chips.map((chip) => (
                            <span
                              key={chip}
                              className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs text-primary"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-1 text-sm text-muted-foreground">
                          {step.detail}
                        </p>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
    </div>
  );
}

/** A structured voice-call example card. */
export function CallingCard({ calling }: { calling: Solutions["calling"] }) {
  return (
          <div className="rounded-2xl border border-primary/15 bg-card p-5 shadow-md">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <FiPhoneCall className="size-4" />
                </span>
                <span>
                  <strong className="block text-sm text-foreground">
                    {calling.cardTitle}
                  </strong>
                  <small className="block text-xs text-muted-foreground">
                    {calling.cardSubtitle}
                  </small>
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-5 items-center gap-[3px]"
              >
                {[40, 75, 100, 60, 85, 45].map((h, i) => (
                  <span
                    key={i}
                    className="block w-[3px] rounded-full bg-primary/60"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </span>
            </div>
            <ol className="relative mt-5 flex flex-col gap-4">
              <span
                aria-hidden="true"
                className="absolute top-4 bottom-4 left-4 w-px bg-primary/20"
              />
              {calling.steps.map((step, i) => (
                <li key={`${step}-${i}`} className="relative flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-tint text-xs font-bold text-primary"
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 rounded-xl bg-tint-2 px-4 py-3 text-sm font-medium text-foreground">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
  );
}
