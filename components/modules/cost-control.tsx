"use client";

import { useState } from "react";
import { AlertTriangle, Banknote, PlusCircle, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Td, Th, Table } from "@/components/ui/table";
import { approvedVariationTotal, contingencyRemaining, forecastFinalCost, invoiceExposure, paidToDate, pendingVariationTotal } from "@/lib/calculations";
import type { Invoice, Payment, PaymentScheduleItem, Project, Variation } from "@/lib/types";
import { currency, percentage, shortDate } from "@/lib/utils";

export function CostControl({ project, variations, invoices, payments, schedule }: { project: Project; variations: Variation[]; invoices: Invoice[]; payments: Payment[]; schedule: PaymentScheduleItem[] }) {
  const [disputeMode, setDisputeMode] = useState(false);
  const finalCost = forecastFinalCost(project, variations);
  const paid = paidToDate(payments);
  const remainingContingency = contingencyRemaining(project, variations);
  const exposure = invoiceExposure(invoices);
  const overpaymentWarning = paid > project.contractSum * 0.15 && schedule.filter((i) => i.status === "paid").length <= 1;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <CostMetric title="Contract sum" value={currency(project.contractSum)} />
        <CostMetric title="Approved variations" value={currency(approvedVariationTotal(variations))} />
        <CostMetric title="Pending variations" value={currency(pendingVariationTotal(variations))} warning />
        <CostMetric title="Forecast final cost" value={currency(finalCost)} />
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle>Budget table</CardTitle>
                <CardDescription>Tracks the signed baseline, extras, invoices and paid amounts.</CardDescription>
              </div>
              <div className="flex gap-2"><Button variant="secondary" size="sm"><Upload className="mr-2 h-4 w-4" />Upload invoice</Button><Button size="sm"><PlusCircle className="mr-2 h-4 w-4" />Add payment</Button></div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <thead><tr><Th>Item</Th><Th>Status</Th><Th className="text-right">Amount</Th></tr></thead>
              <tbody>
                <tr><Td>Original contract sum</Td><Td><Badge>baseline</Badge></Td><Td className="text-right font-bold">{currency(project.contractSum)}</Td></tr>
                <tr><Td>Approved variations</Td><Td><Badge tone="green">approved</Badge></Td><Td className="text-right font-bold">{currency(approvedVariationTotal(variations))}</Td></tr>
                <tr><Td>Pending variations</Td><Td><Badge tone="amber">not yet locked</Badge></Td><Td className="text-right font-bold">{currency(pendingVariationTotal(variations))}</Td></tr>
                <tr><Td>Open invoice exposure</Td><Td><Badge tone={exposure > 0 ? "amber" : "green"}>{exposure > 0 ? "review" : "clear"}</Badge></Td><Td className="text-right font-bold">{currency(exposure)}</Td></tr>
                <tr><Td>Paid to date</Td><Td><Badge tone="blue">cash out</Badge></Td><Td className="text-right font-bold">{currency(paid)}</Td></tr>
                <tr><Td>Contingency remaining</Td><Td><Badge tone={remainingContingency >= 0 ? "green" : "red"}>{remainingContingency >= 0 ? "inside contingency" : "over contingency"}</Badge></Td><Td className="text-right font-black text-ink">{currency(remainingContingency)}</Td></tr>
              </tbody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment warnings</CardTitle>
            <CardDescription>Flags front-loaded or unsupported payments.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {overpaymentWarning ? (
              <div className="rounded-2xl bg-red-50 p-4 text-sm leading-6 text-red-800 ring-1 ring-red-200"><AlertTriangle className="mb-2 h-5 w-5" />Paid amount looks high compared with completed milestones. Request evidence of completed work before paying more.</div>
            ) : (
              <div className="rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800 ring-1 ring-emerald-200">Payments look broadly aligned with the sample schedule.</div>
            )}
            <div>
              <div className="mb-2 flex justify-between text-xs font-semibold text-slate-500"><span>Paid vs forecast</span><span>{percentage(paid, finalCost)}%</span></div>
              <Progress value={percentage(paid, finalCost)} />
            </div>
            <Button variant="secondary" className="w-full" onClick={() => setDisputeMode((v) => !v)}>{disputeMode ? "Hide dispute form" : "Mark payment as disputed"}</Button>
            {disputeMode && (
              <div className="space-y-3 rounded-2xl bg-slate-50 p-3">
                <Field label="Disputed invoice/payment"><Input placeholder="Invoice reference" /></Field>
                <Field label="Reason"><Select><option>Work not complete</option><option>Amount not agreed</option><option>Variation not approved</option><option>Defective work</option><option>Other</option></Select></Field>
                <Button size="sm" variant="danger">Save dispute note</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Payment schedule tracker</CardTitle>
          <CardDescription>Milestone-based schedule with due dates and status labels.</CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <thead><tr><Th>Milestone</Th><Th>Due date</Th><Th>Status</Th><Th className="text-right">Amount</Th></tr></thead>
            <tbody>
              {schedule.map((item) => (
                <tr key={item.id}><Td className="font-semibold text-ink">{item.milestone}</Td><Td>{shortDate(item.dueDate)}</Td><Td><Badge tone={item.status === "paid" ? "green" : item.status === "disputed" ? "red" : item.status === "due" ? "amber" : "neutral"}>{item.status}</Badge></Td><Td className="text-right font-bold">{currency(item.amount)}</Td></tr>
              ))}
            </tbody>
          </Table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices and payments</CardTitle>
          <CardDescription>Upload invoices, log payments and separate factual records from disputed items.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-bold text-ink"><Banknote className="h-4 w-4" />Invoices</h3>
            <Table><thead><tr><Th>Ref</Th><Th>Date</Th><Th>Status</Th><Th className="text-right">Amount</Th></tr></thead><tbody>{invoices.map((invoice) => <tr key={invoice.id}><Td>{invoice.reference}</Td><Td>{shortDate(invoice.date)}</Td><Td><Badge tone={invoice.status === "paid" ? "green" : invoice.status === "disputed" ? "red" : "amber"}>{invoice.status}</Badge></Td><Td className="text-right font-bold">{currency(invoice.amount)}</Td></tr>)}</tbody></Table>
          </div>
          <div>
            <h3 className="mb-3 flex items-center gap-2 font-bold text-ink"><Banknote className="h-4 w-4" />Payments</h3>
            <Table><thead><tr><Th>Date</Th><Th>Method</Th><Th>Note</Th><Th className="text-right">Amount</Th></tr></thead><tbody>{payments.map((payment) => <tr key={payment.id}><Td>{shortDate(payment.date)}</Td><Td>{payment.method}</Td><Td>{payment.note}</Td><Td className="text-right font-bold">{currency(payment.amount)}</Td></tr>)}</tbody></Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function CostMetric({ title, value, warning = false }: { title: string; value: string; warning?: boolean }) {
  return <Card><CardContent><p className="text-sm font-semibold text-slate-500">{title}</p><p className={`mt-2 text-2xl font-black ${warning ? "text-amber-700" : "text-ink"}`}>{value}</p></CardContent></Card>;
}
