import { cn } from "@/lib/utils";

/**
 * The Diyo mark drawn as SVG and animated with CSS only (see "logo-loader" in
 * globals.css), so it works in server components and before JS has loaded.
 */
export function LogoLoader({ className }: { className?: string }) {
  return (
    <div role="status" aria-live="polite" className={cn("flex flex-col items-center", className)}>
      <div className="relative">
        <span aria-hidden="true" className="logo-loader-glow absolute inset-0 -m-10 rounded-full bg-primary/25 blur-3xl" />
        <svg
          viewBox="440 525 1050 883"
          aria-hidden="true"
          className="logo-loader-float relative h-24 w-auto text-primary sm:h-32"
          fill="none"
        >
          {/* The chevron "D", drawn in and out */}
          <path
            className="logo-loader-chevron"
            d="M796 629H1134L1386 965L1134 1303H796"
            pathLength={1}
            stroke="currentColor"
            strokeWidth={168}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* The two nodes and the link between them */}
          <g className="logo-loader-nodes" fill="currentColor">
            <circle cx={545} cy={965} r={84} />
            <circle cx={966} cy={965} r={84} />
            <path d="M578 888Q755 964 932 888L932 1043Q755 967 578 1043Z" />
          </g>
          {/* A light dot travelling from one node to the other */}
          <circle className="logo-loader-dot" cx={545} cy={965} r={34} fill="var(--background)" />
        </svg>
      </div>
      <div aria-hidden="true" className="mt-10 h-1 w-28 overflow-hidden rounded-full bg-primary/15">
        <span className="logo-loader-bar block h-full w-1/2 rounded-full bg-primary" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
