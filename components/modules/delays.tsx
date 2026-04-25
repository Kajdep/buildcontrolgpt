"use client";

import { useMemo, useState } from "react";
import { CalendarPlus, FileClock, Mail, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Td, Th, Table } from "@/components/ui/table";
import type { DelayEvent, Project } from "@/lib/types";
import { daysBetween, shortDate } from "@/lib/utils";
import { daysDelayed, missingDelayEvidence, openDelayCount } from "@/lib/calculations";

export function DelayTimeline({ project, delays }: { project: Project; delays: DelayEvent[] }) {
  const [eventTitle, setEventTitle] = useState("Late structural steel delivery");
  const requestMessage = useMemo(() => `Hi Pat,\n\nPlease could you send an updated programme showing the current forecast completion date and the effect of the recent delay item: ${eventTitle}.\n\nFor my records, please also confirm:\n\n1. The cause of the delay\n2. The dates affected\n3. What evidence supports the delay position\n4. What can be done to reduce further delay\n\nThanks,\nAlex`, [eventTitle]);

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-4">
        <DelayMetric title="Original completion" value={shortDate(project.targetCompletionDate)} />
        <DelayMetric title="Forecast completion" value={shortDate(project.forecastCompletionDate)} />
        <DelayMetric title="Days behind" value={`${daysDelayed(project)} days`} />
        <DelayMetric title="Missing evidence" value={String(missingDelayEvidence(delays))} />
      </section>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Delay Evidence Timeline</CardTitle>
              <CardDescription>Build a timeline of events, causes, dates and evidence.</CardDescription>
            </div>
            <a href="/api/export/delay-timeline" target="_blank" rel="noreferrer"><Button variant="secondary" size="sm"><Printer className="mr-2 h-4 w-4" />Export timeline</Button></a>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="overflow-x-auto">
            <Table>
              <thead><tr><Th>Event</Th><Th>Cause</Th><Th>Dates</Th><Th>Evidence</Th><Th>Status</Th></tr></thead>
              <tbody>
                {delays.map((event) => (
                  <tr key={event.id}>
                    <Td><strong className="text-ink">{event.title}</strong><p className="mt-1 text-xs leading-5 text-slate-500">{event.summary}</p></Td>
                    <Td>{event.cause}</Td>
                    <Td>{shortDate(event.startDate)}{event.endDate ? ` - ${shortDate(event.endDate)} (${daysBetween(event.startDate, event.endDate)} days)` : " onwards"}</Td>
                    <Td>{event.evidenceCount} item(s)</Td>
                    <Td><Badge tone={event.status === "closed" ? "green" : event.status === "needs evidence" ? "amber" : "blue"}>{event.status}</Badge></Td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <h3 className="font-black text-ink">Add delay event</h3>
            <div className="mt-4 space-y-3">
              <Field label="Event title"><Input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} /></Field>
              <Field label="Cause"><Select><option>contractor delay</option><option>homeowner decision delay</option><option>variation delay</option><option>weather</option><option>materials/supply chain</option><option>third-party approval</option><option>building control/planning</option><option>unknown</option></Select></Field>
              <Field label="Start date"><Input type="date" defaultValue="2026-06-14" /></Field>
              <Field label="End date"><Input type="date" defaultValue="2026-06-21" /></Field>
              <Button className="w-full"><CalendarPlus className="mr-2 h-4 w-4" />Save event</Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Revised programme request</CardTitle>
          <CardDescription>Use when the completion position is becoming unclear.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4">
            <div className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-800 ring-1 ring-amber-200"><FileClock className="mb-2 h-5 w-5" />There are {openDelayCount(delays)} open delay event(s). Keep photos, messages and dates together before sending any formal communication.</div>
            <Field label="Delay event to reference"><Input value={eventTitle} onChange={(e) => setEventTitle(e.target.value)} /></Field>
            <Field label="Tone"><Select><option>Polite and factual</option><option>Firm but calm</option><option>For professional review</option></Select></Field>
            <Button><Mail className="mr-2 h-4 w-4" />Generate request</Button>
          </div>
          <div className="rounded-2xl bg-slate-900 p-4 text-sm leading-6 text-white whitespace-pre-wrap">{requestMessage}</div>
        </CardContent>
      </Card>
    </div>
  );
}

function DelayMetric({ title, value }: { title: string; value: string }) {
  return <Card><CardContent><p className="text-sm font-semibold text-slate-500">{title}</p><p className="mt-2 text-xl font-black text-ink">{value}</p></CardContent></Card>;
}
