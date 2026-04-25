import * as React from "react";
import { cn } from "@/lib/utils";

export function Progress({ value, className }: { value: number; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div className={cn("h-2 w-full overflow-hidden rounded-full bg-slate-100", className)}>
      <div
        className={cn(
          "h-full rounded-full transition-all",
          clamped >= 80 && "bg-emerald-600",
          clamped >= 50 && clamped < 80 && "bg-amber-500",
          clamped < 50 && "bg-red-600",
        )}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
