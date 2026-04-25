"use client";

import { Camera, CheckSquare, PlusCircle, Printer } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Td, Th, Table } from "@/components/ui/table";
import type { SnagItem } from "@/lib/types";
import { shortDate } from "@/lib/utils";
import { openSnagCount } from "@/lib/calculations";

export function SnaggingCompletion({ snags }: { snags: SnagItem[] }) {
  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        <SnagMetric title="Open snags" value={String(openSnagCount(snags))} />
        <SnagMetric title="Fixed items" value={String(snags.filter((s) => s.status === "fixed").length)} />
        <SnagMetric title="Completion readiness" value="74/100" />
      </section>

      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Snagging and Completion</CardTitle>
              <CardDescription>Track defects, photos, responsible parties and target fix dates.</CardDescription>
            </div>
            <a href="/api/export/snagging-list" target="_blank" rel="noreferrer"><Button variant="secondary" size="sm"><Printer className="mr-2 h-4 w-4" />Export snagging PDF</Button></a>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 xl:grid-cols-[1fr_22rem]">
          <div className="overflow-x-auto">
            <Table>
              <thead><tr><Th>Location</Th><Th>Issue</Th><Th>Responsible</Th><Th>Fix by</Th><Th>Status</Th><Th>Photos</Th></tr></thead>
              <tbody>
                {snags.map((snag) => <tr key={snag.id}><Td className="font-semibold text-ink">{snag.location}</Td><Td>{snag.issue}</Td><Td>{snag.responsibleParty}</Td><Td>{shortDate(snag.targetFixDate)}</Td><Td><Badge tone={snag.status === "fixed" ? "green" : snag.status === "disputed" ? "red" : "amber"}>{snag.status}</Badge></Td><Td>{snag.photoCount}</Td></tr>)}
              </tbody>
            </Table>
          </div>
          <div className="rounded-2xl bg-slate-50 p-4">
            <h3 className="font-black text-ink">Add snag</h3>
            <div className="mt-4 space-y-3">
              <Field label="Room/location"><Input placeholder="Kitchen" /></Field>
              <Field label="Issue"><Textarea placeholder="Describe the snag in plain factual terms." /></Field>
              <Field label="Responsible party"><Select><option>Builder</option><option>Electrician</option><option>Plumber</option><option>Door/window supplier</option><option>Decorator</option><option>Unknown</option></Select></Field>
              <Field label="Target fix date"><Input type="date" /></Field>
              <div className="grid gap-2 md:grid-cols-2"><Button variant="secondary"><Camera className="mr-2 h-4 w-4" />Add photo</Button><Button><PlusCircle className="mr-2 h-4 w-4" />Save snag</Button></div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Completion checklist</CardTitle>
          <CardDescription>Basic practical checks before final payment or handover.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {[
            "All agreed works visibly complete",
            "Building control completion evidence received",
            "Electrical/gas certificates received where applicable",
            "Snagging list issued with photos",
            "Manuals and warranties received",
            "Final account reconciled against variations",
          ].map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-3 text-sm font-semibold text-slate-700"><CheckSquare className="h-5 w-5 text-emerald-600" />{item}</div>)}
        </CardContent>
      </Card>
    </div>
  );
}

function SnagMetric({ title, value }: { title: string; value: string }) {
  return <Card><CardContent><p className="text-sm font-semibold text-slate-500">{title}</p><p className="mt-2 text-2xl font-black text-ink">{value}</p></CardContent></Card>;
}
