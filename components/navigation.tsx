"use client";

import type { ComponentType } from "react";
import {
  Bot,
  ClipboardCheck,
  Clock3,
  CreditCard,
  FileArchive,
  FileScan,
  FolderOpen,
  Gauge,
  Home,
  ListChecks,
  PoundSterling,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ModuleKey =
  | "dashboard"
  | "wizard"
  | "costs"
  | "variations"
  | "delays"
  | "scanner"
  | "documents"
  | "snagging"
  | "assistant"
  | "exports"
  | "pricing";

const items: { key: ModuleKey; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { key: "dashboard", label: "Dashboard", icon: Gauge },
  { key: "wizard", label: "Setup wizard", icon: ClipboardCheck },
  { key: "costs", label: "Cost control", icon: PoundSterling },
  { key: "variations", label: "Variations", icon: ListChecks },
  { key: "delays", label: "Delays", icon: Clock3 },
  { key: "scanner", label: "Risk scanner", icon: FileScan },
  { key: "documents", label: "Documents", icon: FolderOpen },
  { key: "snagging", label: "Snagging", icon: Home },
  { key: "assistant", label: "AI assistant", icon: Bot },
  { key: "exports", label: "Exports", icon: FileArchive },
  { key: "pricing", label: "Plans", icon: CreditCard },
];

export function Navigation({ active, onChange }: { active: ModuleKey; onChange: (key: ModuleKey) => void }) {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-3 shadow-soft lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
      <div className="flex items-center gap-3 border-b border-slate-100 px-3 py-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink text-white">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-black tracking-tight text-ink">BuildControl</p>
          <p className="text-xs text-slate-500">Companion</p>
        </div>
      </div>
      <nav className="mt-3 grid gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              className={cn(
                "focus-ring flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold transition",
                active === item.key ? "bg-ink text-white" : "text-slate-600 hover:bg-slate-50 hover:text-ink",
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      <div className="mt-4 rounded-2xl bg-mist p-4 text-xs leading-5 text-slate-600">
        <strong className="block text-ink">Plain-English tool</strong>
        Not legal advice. Use with the correct purchased contract and professional review for disputes or complex work.
      </div>
    </aside>
  );
}
