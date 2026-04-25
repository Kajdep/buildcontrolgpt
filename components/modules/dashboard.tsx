import type { ComponentType } from "react";
import { AlertTriangle, CalendarClock, CheckCircle2, CircleDollarSign, FileWarning, ListChecks } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Td, Th, Table } from "@/components/ui/table";
import {
  approvedVariationTotal,
  contingencyRemaining,
  daysDelayed,
  forecastFinalCost,
  missingDelayEvidence,
  openDelayCount,
  openSnagCount,
  paidToDate,
  pendingVariationTotal,
  projectHealthCopy,
} from "@/lib/calculations";
import { currency, percentage, shortDate } from "@/lib/utils";
import type { DelayEvent, Document, Invoice, Payment, Project, RiskFlag, SnagItem, Variation } from "@/lib/types";

export function Dashboard({
  project,
  variations,
  payments,
  invoices,
  delays,
  documents,
  risks,
  snags,
}: {
  project: Project;
  variations: Variation[];
  payments: Payment[];
  invoices: Invoice[];
  delays: DelayEvent[];
  documents: Document[];
  risks: RiskFlag[];
  snags: SnagItem[];
}) {
  const approvedExtras = approvedVariationTotal(variations);
  const pendingExtras = pendingVariationTotal(variations);
  const paid = paidToDate(payments);
  const finalCost = forecastFinalCost(project, variations);
  const remaining = contingencyRemaining(project, variations);
  const missingDocs = documents.filter((doc) => doc.status === "missing");
  const urgentRisks = risks.filter((risk) => risk.level === "red" || risk.level === "amber").slice(0, 4);
  const paymentProgress = percentage(paid, finalCost);
  const openInvoices = invoices.filter((invoice) => invoice.status !== "paid");

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-ink p-6 text-white shadow-soft">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge tone="blue" className="bg-white/10 text-white ring-white/20">Demo project</Badge>
            <h1 className="mt-4 text-3xl font-black tracking-tight md:text-4xl">{project.name}</h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-white/75">{project.propertyAddress}. Current recommendation: {project.contractRoute}. This interface helps organise facts, evidence, costs and questions before professional review.</p>
          </div>
          <div className="min-w-60 rounded-2xl bg-white/10 p-4">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-white/80">Health score</p>
              <p className="text-3xl font-black">{project.healthScore}</p>
            </div>
            <Progress value={project.healthScore} className="mt-3 bg-white/15" />
            <p className="mt-2 text-xs text-white/70">{projectHealthCopy(project.healthScore)}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Metric title="Original contract sum" value={currency(project.contractSum)} icon={CircleDollarSign} hint="Baseline before approved variations" />
        <Metric title="Forecast final cost" value={currency(finalCost)} icon={AlertTriangle} hint={`${currency(approvedExtras)} approved + ${currency(pendingExtras)} pending`} />
        <Metric title="Paid to date" value={currency(paid)} icon={CheckCircle2} hint={`${paymentProgress}% of forecast final cost`} />
        <Metric title="Days delayed" value={`${daysDelayed(project)} days`} icon={CalendarClock} hint={`Forecast completion ${shortDate(project.forecastCompletionDate)}`} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Risk dashboard</CardTitle>
            <CardDescription>Plain-English flags to fix before they become disputes.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-2">
              {urgentRisks.map((risk) => (
                <div key={risk.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-bold text-ink">{risk.title}</h3>
                    <Badge tone={risk.level}>{risk.level}</Badge>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{risk.explanation}</p>
                  <p className="mt-3 rounded-xl bg-white p-3 text-sm font-semibold leading-6 text-slate-700">Action: {risk.action}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Urgent actions</CardTitle>
            <CardDescription>Highest-value things to tidy now.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Action icon={FileWarning} title="Resolve missing insurance note" detail={`${missingDocs.length} missing document flagged`} />
            <Action icon={ListChecks} title="Clarify drain rerouting variation" detail={`${pendingExtras > 0 ? currency(pendingExtras) : "No"} pending extras`} />
            <Action icon={CalendarClock} title="Ask for revised programme" detail={`${openDelayCount(delays)} open delay events, ${missingDelayEvidence(delays)} need evidence`} />
            <Action icon={AlertTriangle} title="Check payment exposure" detail={`${openInvoices.length} invoice pending or disputed`} />
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <MiniDashboard title="Cost dashboard" rows={[
          ["Approved extras", currency(approvedExtras)],
          ["Likely extras", currency(pendingExtras)],
          ["Contingency remaining", currency(remaining)],
          ["Payment status", `${paymentProgress}% paid`],
        ]} />
        <MiniDashboard title="Delay dashboard" rows={[
          ["Original completion", shortDate(project.targetCompletionDate)],
          ["Forecast completion", shortDate(project.forecastCompletionDate)],
          ["Open delay events", String(openDelayCount(delays))],
          ["Missing evidence", String(missingDelayEvidence(delays))],
        ]} />
        <MiniDashboard title="Readiness dashboard" rows={[
          ["Contract-readiness", `${project.readinessScore}/100`],
          ["Missing documents", String(missingDocs.length)],
          ["Unresolved variations", String(variations.filter((v) => v.status === "needs clarification").length)],
          ["Open snags", String(openSnagCount(snags))],
        ]} />
      </section>
    </div>
  );
}

function Metric({ title, value, hint, icon: Icon }: { title: string; value: string; hint: string; icon: ComponentType<{ className?: string }> }) {
  return (
    <Card>
      <CardContent>
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-slate-500">{title}</p>
            <p className="mt-2 text-2xl font-black tracking-tight text-ink">{value}</p>
            <p className="mt-1 text-xs leading-5 text-slate-500">{hint}</p>
          </div>
          <div className="rounded-2xl bg-mist p-3 text-ink">
            <Icon className="h-5 w-5" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Action({ title, detail, icon: Icon }: { title: string; detail: string; icon: ComponentType<{ className?: string }> }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
      <Icon className="mt-0.5 h-4 w-4 text-amber-600" />
      <div>
        <p className="text-sm font-bold text-ink">{title}</p>
        <p className="text-xs leading-5 text-slate-500">{detail}</p>
      </div>
    </div>
  );
}

function MiniDashboard({ title, rows }: { title: string; rows: [string, string][] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <thead>
            <tr><Th>Item</Th><Th className="text-right">Position</Th></tr>
          </thead>
          <tbody>
            {rows.map(([label, value]) => (
              <tr key={label}><Td>{label}</Td><Td className="text-right font-bold text-ink">{value}</Td></tr>
            ))}
          </tbody>
        </Table>
      </CardContent>
    </Card>
  );
}
