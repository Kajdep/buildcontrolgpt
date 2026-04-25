import type { DelayEvent, Invoice, Payment, Project, SnagItem, Variation } from "./types";
import { daysBetween } from "./utils";

export function approvedVariationTotal(variations: Variation[]) {
  return variations.filter((v) => v.status === "approved").reduce((sum, v) => sum + v.costImpact, 0);
}

export function pendingVariationTotal(variations: Variation[]) {
  return variations
    .filter((v) => ["draft", "sent to builder", "needs clarification"].includes(v.status))
    .reduce((sum, v) => sum + v.costImpact, 0);
}

export function paidToDate(payments: Payment[]) {
  return payments.reduce((sum, payment) => sum + payment.amount, 0);
}

export function invoiceExposure(invoices: Invoice[]) {
  return invoices.filter((i) => i.status !== "paid").reduce((sum, invoice) => sum + invoice.amount, 0);
}

export function forecastFinalCost(project: Project, variations: Variation[]) {
  return project.contractSum + approvedVariationTotal(variations) + pendingVariationTotal(variations);
}

export function contingencyRemaining(project: Project, variations: Variation[]) {
  return project.contingency - approvedVariationTotal(variations) - pendingVariationTotal(variations);
}

export function daysDelayed(project: Project) {
  return daysBetween(project.targetCompletionDate, project.forecastCompletionDate);
}

export function openDelayCount(events: DelayEvent[]) {
  return events.filter((event) => event.status !== "closed").length;
}

export function missingDelayEvidence(events: DelayEvent[]) {
  return events.filter((event) => event.status === "needs evidence" || event.evidenceCount === 0).length;
}

export function openSnagCount(items: SnagItem[]) {
  return items.filter((item) => item.status !== "fixed").length;
}

export function projectHealthCopy(score: number) {
  if (score >= 80) return "Project looks controlled";
  if (score >= 60) return "Some risks need attention";
  return "High-risk project position";
}
