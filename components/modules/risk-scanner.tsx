"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, CheckCircle2, FileSearch, HelpCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Textarea } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import type { RiskFlag } from "@/lib/types";

const sampleQuote = `Fixed price extension works: £78,000 inc VAT. Includes foundations, masonry, roof, plastering, basic electrical and plumbing labour. Kitchen by client. Drainage works subject to inspection. Start early May, expected duration 16-18 weeks. Interim payments by stage. Excludes planning fees, building control fees and appliances.`;

export function RiskScanner({ risks }: { risks: RiskFlag[] }) {
  const [text, setText] = useState(sampleQuote);
  const score = useMemo(() => {
    let value = 78;
    if (/estimate|subject to|provisional/i.test(text)) value -= 18;
    if (!/vat/i.test(text)) value -= 12;
    if (!/start/i.test(text)) value -= 10;
    if (!/week|completion|duration/i.test(text)) value -= 10;
    if (!/exclude/i.test(text)) value -= 8;
    return Math.max(12, value);
  }, [text]);

  const dynamicFlags = useMemo(() => {
    const flags: RiskFlag[] = [];
    if (/subject to|provisional/i.test(text)) flags.push({ id: "dyn1", level: "amber", title: "Provisional or uncertain cost language", explanation: "The wording suggests some costs may not be fixed.", action: "Ask for a fixed allowance, rate or decision process before signing." });
    if (!/vat/i.test(text)) flags.push({ id: "dyn2", level: "red", title: "VAT not clear", explanation: "If VAT is not clearly included or excluded, the budget can change materially.", action: "Ask whether VAT is included and at what rate." });
    if (!/completion|duration|week/i.test(text)) flags.push({ id: "dyn3", level: "red", title: "No completion timing", explanation: "There is no clear completion date or duration in the pasted text.", action: "Ask for a start date, target completion date and programme assumptions." });
    if (!/variation|change/i.test(text)) flags.push({ id: "dyn4", level: "amber", title: "No variation process", explanation: "The quote does not clearly explain how changes will be priced and approved.", action: "Agree that changes need written cost/time impact before approval." });
    return flags.length ? flags : risks;
  }, [text, risks]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Quote-to-Contract Risk Scanner</CardTitle>
          <CardDescription>Paste quote or specification text. The MVP uses local rules; the API route can be connected to an AI model later.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 xl:grid-cols-[1fr_24rem]">
          <div className="space-y-4">
            <Field label="Quote/specification text"><Textarea value={text} onChange={(e) => setText(e.target.value)} className="min-h-64" /></Field>
            <div className="flex flex-wrap gap-3"><Button><FileSearch className="mr-2 h-4 w-4" />Scan risk</Button><Button variant="secondary">Upload document</Button></div>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-500">Contract-readiness score</p>
            <p className="mt-2 text-5xl font-black text-ink">{score}</p>
            <Progress value={score} className="mt-4" />
            <p className="mt-4 text-sm leading-6 text-slate-600">This is a practical completeness score, not a legal opinion. Red or amber flags should be clarified before signing.</p>
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 lg:grid-cols-2">
        {dynamicFlags.map((flag) => (
          <Card key={flag.id}>
            <CardContent>
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  {flag.level === "green" ? <CheckCircle2 className="mt-1 h-5 w-5 text-emerald-600" /> : flag.level === "amber" ? <HelpCircle className="mt-1 h-5 w-5 text-amber-600" /> : <AlertTriangle className="mt-1 h-5 w-5 text-red-600" />}
                  <div>
                    <h3 className="font-black text-ink">{flag.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{flag.explanation}</p>
                    <p className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm font-semibold leading-6 text-slate-700">Question/action: {flag.action}</p>
                  </div>
                </div>
                <Badge tone={flag.level}>{flag.level}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Missing documents checklist</CardTitle>
          <CardDescription>Recommended evidence to collect before signing or before escalating a dispute.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {[
            "Signed quote or final offer",
            "Current drawings register",
            "Specification / inclusions list",
            "Written exclusions",
            "Payment schedule",
            "Insurance confirmation",
            "Building control path",
            "Variation approval process",
          ].map((item) => <div key={item} className="rounded-2xl bg-slate-50 p-3 text-sm font-semibold text-slate-700">{item}</div>)}
        </CardContent>
      </Card>
    </div>
  );
}
