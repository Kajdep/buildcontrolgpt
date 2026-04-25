"use client";

import { useState } from "react";
import { ShieldCheck, UserPlus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function AuthBanner() {
  const [created, setCreated] = useState(true);
  return (
    <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-lg font-black text-ink">{created ? "Demo homeowner account" : "Create your homeowner account"}</h1>
              <Badge tone={created ? "green" : "amber"}>{created ? "signed in" : "setup needed"}</Badge>
            </div>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Supabase Auth is scaffolded for production. This MVP runs in demo mode so the full project workflow is visible immediately.
            </p>
          </div>
        </div>
        <Button variant={created ? "secondary" : "primary"} onClick={() => setCreated(true)}>
          <UserPlus className="mr-2 h-4 w-4" />{created ? "Account ready" : "Create account"}
        </Button>
      </div>
    </div>
  );
}
