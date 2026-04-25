"use client";

import { useMemo, useState } from "react";
import { Mail, PlusCircle, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Td, Th, Table } from "@/components/ui/table";
import type { Variation } from "@/lib/types";
import { currency } from "@/lib/utils";

export function VariationGuardian({ variations }: { variations: Variation[] }) {
  const [draftTitle, setDraftTitle] = useState("Drain rerouting clarification");
  const [draftCost, setDraftCost] = useState("2900");
  const [draftDays, setDraftDays] = useState("5");
  const draftMessage = useMemo(() => {
    return `Hi Pat,\n\nBefore I approve this as a variation, please can you confirm:\n\n1. The reason this work is required\n2. The fixed cost or clearly itemised estimate\n3. Any time impact on the target completion date\n4. Whether there are alternatives\n5. Which drawing, photo or site condition this relates to\n\nFor my records, I will treat this as not yet approved until these points are clear in writing.\n\nThanks,\nAlex`;
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Variation Guardian</CardTitle>
              <CardDescription>Record requested changes before they silently change the budget or completion date.</CardDescription>
            </div>
            <a href="/api/export/variation-register" target="_blank" rel="noreferrer"><Button variant="secondary" size="sm"><Printer className="mr-2 h-4 w-4" />Export register</Button></a>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="overflow-x-auto">
            <Table>
              <thead><tr><Th>Variation</Th><Th>Category</Th><Th>Status</Th><Th className="text-right">Cost</Th><Th className="text-right">Time</Th></tr></thead>
              <tbody>
                {variations.map((variation) => (
                  <tr key={variation.id}>
                    <Td><strong className="text-ink">{variation.title}</strong><p className="mt-1 text-xs leading-5 text-slate-500">{variation.description}</p></Td>
                    <Td>{variation.category}</Td>
                    <Td><Badge tone={variation.status === "approved" ? "green" : variation.status === "rejected" ? "red" : "amber"}>{variation.status}</Badge></Td>
                    <Td className="text-right font-bold">{currency(variation.costImpact)}</Td>
                    <Td className="text-right font-bold">{variation.timeImpactDays} days</Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <h3 className="font-black text-ink">New variation</h3>
            <div className="mt-4 space-y-3">
              <Field label="Title"><Input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} /></Field>
              <Field label="Classification"><Select><option>homeowner requested</option><option>contractor requested</option><option>necessary</option><option>optional</option><option>unknown</option></Select></Field>
              <Field label="Cost impact"><Input value={draftCost} onChange={(e) => setDraftCost(e.target.value)} /></Field>
              <Field label="Time impact"><Input value={draftDays} onChange={(e) => setDraftDays(e.target.value)} /></Field>
              <Button className="w-full"><PlusCircle className="mr-2 h-4 w-4" />Create draft</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Builder message generator</CardTitle>
          <CardDescription>Creates polite, evidence-focused messages without making legal assertions.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <Field label="Selected variation"><Input value={draftTitle} onChange={(e) => setDraftTitle(e.target.value)} /></Field>
            <Field label="What do you need from the builder?"><Textarea defaultValue="Clarify price, time impact, reason for work and whether the cost is fixed or provisional." /></Field>
            <Button><Mail className="mr-2 h-4 w-4" />Generate email/message</Button>
          </div>
          <div className="rounded-2xl bg-slate-900 p-4 text-sm leading-6 text-white whitespace-pre-wrap">{draftMessage}</div>
        </CardContent>
      </Card>
    </div>
  );
}
