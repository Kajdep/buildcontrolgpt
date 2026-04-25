"use client";

import { useMemo, useState } from "react";
import { FileUp, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Field, Input, Select } from "@/components/ui/field";
import { Td, Th, Table } from "@/components/ui/table";
import type { Document } from "@/lib/types";
import { shortDate } from "@/lib/utils";

export function DocumentsManager({ documents }: { documents: Document[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("all");
  const filtered = useMemo(() => documents.filter((doc) => (tag === "all" || doc.tag === tag) && doc.name.toLowerCase().includes(query.toLowerCase())), [documents, query, tag]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <CardTitle>Documents</CardTitle>
              <CardDescription>Upload, tag and retrieve project evidence by category.</CardDescription>
            </div>
            <Button><FileUp className="mr-2 h-4 w-4" />Upload document</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-[1fr_14rem]">
            <Field label="Search"><div className="relative"><Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" /><Input value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" placeholder="Search filenames" /></div></Field>
            <Field label="Tag"><Select value={tag} onChange={(e) => setTag(e.target.value)}><option value="all">All tags</option><option>quote</option><option>invoice</option><option>drawing</option><option>specification</option><option>photo</option><option>email</option><option>whatsapp</option><option>planning</option><option>building control</option><option>insurance</option><option>structural engineer</option><option>other</option></Select></Field>
          </div>
          <div className="mt-6 overflow-x-auto">
            {filtered.length ? (
              <Table>
                <thead><tr><Th>Name</Th><Th>Tag</Th><Th>Uploaded</Th><Th>Status</Th></tr></thead>
                <tbody>
                  {filtered.map((doc) => <tr key={doc.id}><Td className="font-semibold text-ink">{doc.name}</Td><Td>{doc.tag}</Td><Td>{shortDate(doc.uploadedAt)}</Td><Td><Badge tone={doc.status === "available" ? "green" : doc.status === "missing" ? "red" : "amber"}>{doc.status}</Badge></Td></tr>)}
                </tbody>
              </Table>
            ) : <EmptyState title="No documents found" description="Adjust the search or upload the first document for this tag." action="Upload now" />}
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-4 md:grid-cols-3">
        <DocBucket title="Pre-signing essentials" items={["Quote", "Drawings", "Specification", "Exclusions"]} />
        <DocBucket title="Compliance and approvals" items={["Planning", "Building control", "Party wall", "Insurance"]} />
        <DocBucket title="Evidence trail" items={["Photos", "Emails", "WhatsApp export", "Invoices"]} />
      </section>
    </div>
  );
}

function DocBucket({ title, items }: { title: string; items: string[] }) {
  return <Card><CardHeader><CardTitle>{title}</CardTitle></CardHeader><CardContent className="space-y-2">{items.map((item) => <div key={item} className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700">{item}</div>)}</CardContent></Card>;
}
