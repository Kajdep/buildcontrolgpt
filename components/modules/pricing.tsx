"use client";

import { Check, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "£0",
    tone: "neutral" as const,
    description: "One project, limited uploads and the basic dashboard.",
    features: ["One active project", "Core dashboard", "Manual quote scanner", "Limited document list"],
    cta: "Current plan",
    plan: "free",
  },
  {
    name: "Project Pack",
    price: "£29 one-off",
    tone: "blue" as const,
    description: "Paid export and risk scan for a single project.",
    features: ["Pre-signing project pack", "Risk scan export", "Variation register", "Adviser review PDF"],
    cta: "Buy export pack",
    plan: "project_pack",
  },
  {
    name: "Build Control Plus",
    price: "£12/month",
    tone: "purple" as const,
    description: "Unlimited variations, delays, AI drafting, storage and exports.",
    features: ["Unlimited PDF exports", "AI drafting", "Delay evidence timeline", "Document storage", "Professional review marketplace placeholder"],
    cta: "Start Plus",
    plan: "plus",
  },
];

export function PricingPanel() {
  async function checkout(plan: string) {
    const response = await fetch("/api/stripe/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan }) });
    const data = await response.json();
    if (data.url) window.location.href = data.url;
    else alert(data.message ?? "Stripe is not configured yet.");
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Monetisation</CardTitle>
          <CardDescription>Stripe-ready placeholders for free, one-off and subscription tiers.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Badge tone={plan.tone}>{plan.name}</Badge>
                  <p className="mt-4 text-3xl font-black tracking-tight text-ink">{plan.price}</p>
                </div>
                <CreditCard className="h-5 w-5 text-slate-400" />
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{plan.description}</p>
              <ul className="mt-5 space-y-3">
                {plan.features.map((feature) => <li key={feature} className="flex gap-3 text-sm font-semibold text-slate-700"><Check className="h-5 w-5 shrink-0 text-emerald-600" />{feature}</li>)}
              </ul>
              <Button className="mt-6 w-full" variant={plan.plan === "free" ? "secondary" : "primary"} onClick={() => checkout(plan.plan)}>{plan.cta}</Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
