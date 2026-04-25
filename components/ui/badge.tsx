import * as React from "react";
import { cn } from "@/lib/utils";
import type { RiskLevel } from "@/lib/types";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: RiskLevel | "neutral" | "blue" | "purple";
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold",
        tone === "green" && "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200",
        tone === "amber" && "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
        tone === "red" && "bg-red-50 text-red-700 ring-1 ring-red-200",
        tone === "neutral" && "bg-slate-100 text-slate-700 ring-1 ring-slate-200",
        tone === "blue" && "bg-blue-50 text-blue-700 ring-1 ring-blue-200",
        tone === "purple" && "bg-purple-50 text-purple-700 ring-1 ring-purple-200",
        className,
      )}
      {...props}
    />
  );
}
