import { Download, FileArchive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const exports = [
  { title: "Pre-signing project pack", description: "Project basics, parties, scope, drawings, payment schedule and risk summary.", href: "/api/export/project-pack" },
  { title: "Scope of works schedule", description: "Plain-English list of included, excluded and unclear works.", href: "/api/export/scope-of-works" },
  { title: "Drawings/specification register", description: "References, revisions and document status for professional review.", href: "/api/export/drawing-register" },
  { title: "Payment schedule", description: "Milestone payments, due dates, amounts and status labels.", href: "/api/export/payment-schedule" },
  { title: "Variation register", description: "Cost/time impact and status of each variation request.", href: "/api/export/variation-register" },
  { title: "Delay evidence timeline", description: "Delay events, causes, dates and evidence counts.", href: "/api/export/delay-timeline" },
  { title: "Weekly progress report", description: "Cost, delay, risk and action summary for the week.", href: "/api/export/weekly-progress-report" },
  { title: "Snagging list", description: "Open issues, photos, responsible parties and fix dates.", href: "/api/export/snagging-list" },
  { title: "Adviser review pack", description: "Compact bundle for architect, surveyor, contract administrator or solicitor.", href: "/api/export/adviser-review-pack" },
];

export function ExportCentre() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>PDF Export Centre</CardTitle>
          <CardDescription>Generate clean, user-owned PDFs for records or professional review.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {exports.map((item) => (
            <div key={item.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
              <FileArchive className="h-5 w-5 text-ink" />
              <h3 className="mt-3 font-black text-ink">{item.title}</h3>
              <p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{item.description}</p>
              <a href={item.href} target="_blank" rel="noreferrer"><Button className="mt-4 w-full" variant="secondary"><Download className="mr-2 h-4 w-4" />Export PDF</Button></a>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
