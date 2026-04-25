"use client";

import { useState } from "react";
import { AuthBanner } from "@/components/auth-banner";
import { Navigation, type ModuleKey } from "@/components/navigation";
import { AiAssistant } from "@/components/modules/assistant";
import { CostControl } from "@/components/modules/cost-control";
import { Dashboard } from "@/components/modules/dashboard";
import { DelayTimeline } from "@/components/modules/delays";
import { DocumentsManager } from "@/components/modules/documents";
import { ExportCentre } from "@/components/modules/exports";
import { PricingPanel } from "@/components/modules/pricing";
import { RiskScanner } from "@/components/modules/risk-scanner";
import { SnaggingCompletion } from "@/components/modules/snagging";
import { VariationGuardian } from "@/components/modules/variations";
import { ContractWizard } from "@/components/modules/wizard";
import {
  aiMessages,
  delayEvents,
  documents,
  drawings,
  invoices,
  paymentSchedule,
  payments,
  riskFlags,
  sampleProject,
  scopeItems,
  snagItems,
  specifications,
  variations,
} from "@/lib/mock-data";

export default function Home() {
  const [active, setActive] = useState<ModuleKey>("dashboard");

  return (
    <main className="min-h-screen p-4 md:p-6">
      <div className="mx-auto grid max-w-[90rem] gap-6 lg:grid-cols-[17rem_1fr]">
        <Navigation active={active} onChange={setActive} />
        <section className="min-w-0">
          <AuthBanner />
          {active === "dashboard" && <Dashboard project={sampleProject} variations={variations} payments={payments} invoices={invoices} delays={delayEvents} documents={documents} risks={riskFlags} snags={snagItems} />}
          {active === "wizard" && <ContractWizard project={sampleProject} scopeItems={scopeItems} drawings={drawings} specifications={specifications} />}
          {active === "costs" && <CostControl project={sampleProject} variations={variations} invoices={invoices} payments={payments} schedule={paymentSchedule} />}
          {active === "variations" && <VariationGuardian variations={variations} />}
          {active === "delays" && <DelayTimeline project={sampleProject} delays={delayEvents} />}
          {active === "scanner" && <RiskScanner risks={riskFlags} />}
          {active === "documents" && <DocumentsManager documents={documents} />}
          {active === "snagging" && <SnaggingCompletion snags={snagItems} />}
          {active === "assistant" && <AiAssistant initialMessages={aiMessages} />}
          {active === "exports" && <ExportCentre />}
          {active === "pricing" && <PricingPanel />}
        </section>
      </div>
    </main>
  );
}
