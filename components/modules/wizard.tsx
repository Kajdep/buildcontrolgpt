"use client";

import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Download, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import type { Project, RegisterItem, ScopeItem } from "@/lib/types";
import { currency, shortDate } from "@/lib/utils";

const steps = [
  "Project basics",
  "People and companies",
  "Scope",
  "Drawings/specification",
  "Dates",
  "Payment schedule",
  "Responsibilities",
  "Risk review",
  "Export pack",
];

export function ContractWizard({ project, scopeItems, drawings, specifications }: { project: Project; scopeItems: ScopeItem[]; drawings: RegisterItem[]; specifications: RegisterItem[] }) {
  const [step, setStep] = useState(0);
  const progress = useMemo(() => Math.round(((step + 1) / steps.length) * 100), [step]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <CardTitle>Contract Setup Wizard</CardTitle>
              <CardDescription>Save/resume onboarding for the project pack. The wording is deliberately plain English and does not reproduce JCT clauses.</CardDescription>
            </div>
            <Badge tone="blue">Step {step + 1} of {steps.length}</Badge>
          </div>
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
              <span>{steps[step]}</span>
              <span>{progress}% complete</span>
            </div>
            <Progress value={progress} />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 lg:grid-cols-[14rem_1fr]">
            <ol className="space-y-2">
              {steps.map((label, index) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() => setStep(index)}
                    className={`w-full rounded-2xl px-3 py-2 text-left text-sm font-semibold ${index === step ? "bg-ink text-white" : index < step ? "bg-emerald-50 text-emerald-700" : "bg-slate-50 text-slate-500"}`}
                  >
                    {index < step ? "✓ " : ""}{label}
                  </button>
                </li>
              ))}
            </ol>
            <div className="rounded-3xl border border-slate-100 bg-slate-50 p-5">
              {step === 0 && <ProjectBasics project={project} />}
              {step === 1 && <People />}
              {step === 2 && <Scope scopeItems={scopeItems} />}
              {step === 3 && <Registers drawings={drawings} specifications={specifications} />}
              {step === 4 && <Dates project={project} />}
              {step === 5 && <Payments />}
              {step === 6 && <Responsibilities />}
              {step === 7 && <RiskReview project={project} />}
              {step === 8 && <ExportStep project={project} />}
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-between">
            <Button variant="secondary" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}><ArrowLeft className="mr-2 h-4 w-4" />Back</Button>
            <div className="flex gap-3">
              <Button variant="secondary"><Save className="mr-2 h-4 w-4" />Save draft</Button>
              {step < steps.length - 1 ? (
                <Button onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}>Next<ArrowRight className="ml-2 h-4 w-4" /></Button>
              ) : (
                <a href="/api/export/project-pack" target="_blank" rel="noreferrer"><Button><Download className="mr-2 h-4 w-4" />Export pack</Button></a>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ProjectBasics({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Project basics" description="Capture the facts that determine the right level of contract discipline." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Project type"><Input defaultValue={project.projectType} /></Field>
        <Field label="Estimated project value"><Input defaultValue={currency(project.estimatedValue)} /></Field>
        <Field label="Property address"><Input defaultValue={project.propertyAddress} /></Field>
        <Field label="Has work started?"><Select defaultValue="no"><option value="no">No</option><option value="yes">Yes</option></Select></Field>
        <Field label="Quote basis"><Select defaultValue={project.quoteBasis}><option>fixed price</option><option>estimate</option><option>day rate</option><option>mixed</option></Select></Field>
        <Field label="Is contractor designing any part?"><Select defaultValue={project.contractorDesign ? "yes" : "no"}><option value="yes">Yes</option><option value="no">No</option><option value="unknown">Not sure</option></Select></Field>
      </div>
    </div>
  );
}

function People() {
  return (
    <div className="space-y-5">
      <SectionTitle title="People and companies" description="List everyone whose decisions, approvals or instructions may matter later." />
      <div className="grid gap-4 md:grid-cols-2">
        {['Homeowner', 'Builder', 'Architect / consultant', 'Structural engineer'].map((label) => (
          <Field key={label} label={label}><Input placeholder={`${label} name, organisation and email`} /></Field>
        ))}
      </div>
    </div>
  );
}

function Scope({ scopeItems }: { scopeItems: ScopeItem[] }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Scope of works" description="Turn the quote into a clear schedule of what is in, out, assumed or missing." />
      <div className="space-y-3">
        {scopeItems.map((item) => (
          <div key={item.id} className="rounded-2xl bg-white p-4 ring-1 ring-slate-100">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-bold text-ink">{item.area}</p>
                <p className="text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
              <Badge tone={item.risk}>{item.included ? "included" : "excluded"}</Badge>
            </div>
          </div>
        ))}
      </div>
      <Field label="Add another scope note"><Textarea placeholder="Example: Builder to include waste disposal and making good unless expressly excluded." /></Field>
    </div>
  );
}

function Registers({ drawings, specifications }: { drawings: RegisterItem[]; specifications: RegisterItem[] }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Drawings and specification" description="Record document references and revisions so everyone knows what was priced." />
      <Register title="Drawings" items={drawings} />
      <Register title="Specifications" items={specifications} />
    </div>
  );
}

function Register({ title, items }: { title: string; items: RegisterItem[] }) {
  return (
    <div>
      <h3 className="mb-2 font-bold text-ink">{title}</h3>
      <div className="grid gap-2">
        {items.map((item) => (
          <div key={item.id} className="grid gap-2 rounded-2xl bg-white p-3 text-sm ring-1 ring-slate-100 md:grid-cols-4">
            <strong>{item.reference}</strong><span>{item.title}</span><span>Rev {item.revision}</span><span>{shortDate(item.date)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Dates({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Dates" description="Capture start, target completion and programme assumptions." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Start date"><Input type="date" defaultValue={project.startDate} /></Field>
        <Field label="Target completion"><Input type="date" defaultValue={project.targetCompletionDate} /></Field>
        <Field label="Working days"><Input defaultValue="Monday to Friday, 08:00-17:00" /></Field>
        <Field label="Known constraints"><Input placeholder="Planning conditions, access, school holidays, neighbour limits" /></Field>
      </div>
    </div>
  );
}

function Payments() {
  return (
    <div className="space-y-5">
      <SectionTitle title="Payment schedule" description="Tie payments to visible progress and flag front-loaded requests." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Deposit"><Input defaultValue="10% on signing" /></Field>
        <Field label="Milestone 1"><Input defaultValue="Foundations complete" /></Field>
        <Field label="Milestone 2"><Input defaultValue="Structural steel installed" /></Field>
        <Field label="Retention"><Input defaultValue="5% retained until defect period ends" /></Field>
      </div>
    </div>
  );
}

function Responsibilities() {
  return (
    <div className="space-y-5">
      <SectionTitle title="Responsibilities" description="Avoid silent assumptions about permissions, insurance, design and access." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Planning permission"><Select><option>Already obtained</option><option>Homeowner responsible</option><option>Architect responsible</option><option>Unknown</option></Select></Field>
        <Field label="Building control"><Select><option>Homeowner / architect to arrange</option><option>Builder to arrange</option><option>Unknown</option></Select></Field>
        <Field label="Party wall"><Select><option>Not applicable</option><option>Notice served</option><option>Needs review</option></Select></Field>
        <Field label="Insurance"><Select><option>Home insurer notified</option><option>Needs notification</option><option>Unknown</option></Select></Field>
      </div>
    </div>
  );
}

function RiskReview({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Risk review" description="The app suggests a route, then explains what to check with a professional." />
      <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
        <Badge tone="amber">Recommended route</Badge>
        <h3 className="mt-3 text-xl font-black text-ink">{project.contractRoute}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Because the project is above a simple maintenance job, has drawings and may include contractor-designed elements. This is a product workflow suggestion, not legal advice.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {[
          "Buy the correct current contract from an authorised source.",
          "Check whether contractor design responsibilities need professional wording.",
          "Confirm VAT and exclusions before signing.",
          "Ask a professional to review if there is a live dispute or high-value uncertainty.",
        ].map((item) => <div key={item} className="flex gap-3 rounded-2xl bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-100"><CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />{item}</div>)}
      </div>
    </div>
  );
}

function ExportStep({ project }: { project: Project }) {
  return (
    <div className="space-y-5">
      <SectionTitle title="Export pack" description="Create a clean pack for your own records or for an architect, surveyor, contract administrator or solicitor." />
      <div className="rounded-2xl bg-white p-5 ring-1 ring-slate-100">
        <h3 className="font-bold text-ink">Pack summary</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">Project: {project.name}; property: {project.propertyAddress}; route suggestion: {project.contractRoute}; contract sum: {currency(project.contractSum)}.</p>
      </div>
    </div>
  );
}

function SectionTitle({ title, description }: { title: string; description: string }) {
  return (
    <div>
      <h2 className="text-xl font-black tracking-tight text-ink">{title}</h2>
      <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
    </div>
  );
}
