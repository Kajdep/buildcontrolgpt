import type {
  AiMessage,
  DelayEvent,
  Document,
  Invoice,
  Party,
  Payment,
  PaymentScheduleItem,
  Project,
  RegisterItem,
  RiskFlag,
  ScopeItem,
  SnagItem,
  Variation,
} from "./types";

export const sampleProject: Project = {
  id: "project_rear_extension_demo",
  name: "Rear kitchen extension",
  projectType: "Single-storey rear extension",
  propertyAddress: "22 Cedar Avenue, London N16",
  estimatedValue: 86000,
  contractRoute: "Minor Works with contractor design",
  contractSum: 78000,
  contingency: 8000,
  vatStatus: "VAT included",
  startDate: "2026-05-04",
  targetCompletionDate: "2026-09-11",
  forecastCompletionDate: "2026-09-26",
  healthScore: 72,
  readinessScore: 68,
  hasArchitect: true,
  contractorDesign: true,
  quoteBasis: "fixed price",
};

export const parties: Party[] = [
  { id: "p1", role: "homeowner", name: "Alex Morgan", email: "alex@example.com" },
  { id: "p2", role: "builder", name: "Pat Lewis", organisation: "Lewis & Co Building Ltd", email: "pat@lewisbuild.example" },
  { id: "p3", role: "architect", name: "Sam Taylor", organisation: "Taylor Studio" },
  { id: "p4", role: "structural engineer", name: "Ravi Shah", organisation: "RS Structures" },
];

export const documents: Document[] = [
  { id: "d1", name: "Builder quote v3.pdf", tag: "quote", uploadedAt: "2026-03-15", status: "needs review" },
  { id: "d2", name: "Planning approval notice.pdf", tag: "planning", uploadedAt: "2026-02-18", status: "available" },
  { id: "d3", name: "Architect drawings rev C.pdf", tag: "drawing", uploadedAt: "2026-03-01", status: "available" },
  { id: "d4", name: "Structural calculations.pdf", tag: "structural engineer", uploadedAt: "2026-03-07", status: "available" },
  { id: "d5", name: "Home insurance notification", tag: "insurance", uploadedAt: "2026-04-02", status: "missing" },
];

export const scopeItems: ScopeItem[] = [
  { id: "s1", area: "Demolition", description: "Remove rear wall section and dispose of debris", included: true, risk: "green" },
  { id: "s2", area: "Structure", description: "Install steel beam and padstones to engineer design", included: true, risk: "amber" },
  { id: "s3", area: "Kitchen", description: "Kitchen units and appliances", included: false, risk: "red" },
  { id: "s4", area: "External works", description: "Make good patio levels after extension", included: true, risk: "amber" },
  { id: "s5", area: "Electrical", description: "Lighting layout shown on drawing A105", included: true, risk: "green" },
];

export const drawings: RegisterItem[] = [
  { id: "dr1", reference: "A101", title: "Existing and proposed plans", revision: "C", date: "2026-03-01", status: "current" },
  { id: "dr2", reference: "A105", title: "Electrical layout", revision: "B", date: "2026-03-03", status: "current" },
  { id: "dr3", reference: "S201", title: "Structural steel arrangement", revision: "A", date: "2026-03-07", status: "current" },
];

export const specifications: RegisterItem[] = [
  { id: "sp1", reference: "SPEC-01", title: "Architect specification", revision: "2", date: "2026-03-10", status: "current" },
  { id: "sp2", reference: "BC-01", title: "Building control conditions", revision: "1", date: "2026-03-12", status: "current" },
];

export const paymentSchedule: PaymentScheduleItem[] = [
  { id: "pay1", milestone: "Deposit on contract signing", dueDate: "2026-04-25", amount: 7800, status: "paid" },
  { id: "pay2", milestone: "Foundations complete", dueDate: "2026-05-31", amount: 15600, status: "not due" },
  { id: "pay3", milestone: "Steel installed and inspected", dueDate: "2026-06-30", amount: 15600, status: "not due" },
  { id: "pay4", milestone: "Watertight shell", dueDate: "2026-07-31", amount: 19500, status: "not due" },
  { id: "pay5", milestone: "Practical completion", dueDate: "2026-09-11", amount: 15600, status: "not due" },
  { id: "pay6", milestone: "Retention release after defects period", dueDate: "2026-12-11", amount: 3900, status: "not due" },
];

export const invoices: Invoice[] = [
  { id: "i1", reference: "INV-101", date: "2026-04-25", amount: 7800, status: "paid", linkedMilestone: "Deposit on contract signing" },
  { id: "i2", reference: "INV-107", date: "2026-05-23", amount: 5800, status: "pending", linkedMilestone: "Foundations complete" },
];

export const payments: Payment[] = [
  { id: "m1", date: "2026-04-25", amount: 7800, method: "bank transfer", note: "Deposit paid after quote acceptance" },
];

export const variations: Variation[] = [
  {
    id: "v1",
    title: "Larger roof lantern",
    category: "homeowner requested",
    description: "Change roof lantern from 1.5m x 1m to 2m x 1.2m",
    costImpact: 1850,
    timeImpactDays: 3,
    status: "approved",
    evidence: ["Email approval", "Supplier quote"],
  },
  {
    id: "v2",
    title: "Drain rerouting",
    category: "necessary",
    description: "Unexpected drain alignment discovered after excavation",
    costImpact: 2900,
    timeImpactDays: 5,
    status: "needs clarification",
    evidence: ["Site photo", "Builder message"],
  },
  {
    id: "v3",
    title: "Extra sockets",
    category: "homeowner requested",
    description: "Add four double sockets around kitchen island and garden doors",
    costImpact: 640,
    timeImpactDays: 0,
    status: "sent to builder",
    evidence: ["Marked-up drawing"],
  },
];

export const delayEvents: DelayEvent[] = [
  {
    id: "de1",
    title: "Late structural steel delivery",
    cause: "materials/supply chain",
    startDate: "2026-06-14",
    endDate: "2026-06-21",
    evidenceCount: 3,
    summary: "Builder reported supplier delay. Programme update not yet received.",
    status: "needs evidence",
  },
  {
    id: "de2",
    title: "Building control inspection wait",
    cause: "building control/planning",
    startDate: "2026-07-02",
    endDate: "2026-07-05",
    evidenceCount: 2,
    summary: "Inspection slot pushed back by local authority provider.",
    status: "closed",
  },
];

export const snagItems: SnagItem[] = [
  { id: "sn1", location: "Kitchen", issue: "Uneven silicone line behind sink", responsibleParty: "Builder", targetFixDate: "2026-09-19", status: "open", photoCount: 2 },
  { id: "sn2", location: "Garden doors", issue: "Door catch needs adjustment", responsibleParty: "Door installer", targetFixDate: "2026-09-20", status: "in progress", photoCount: 1 },
  { id: "sn3", location: "Utility room", issue: "Paint touch-up around switch plate", responsibleParty: "Decorator", targetFixDate: "2026-09-18", status: "fixed", photoCount: 1 },
];

export const riskFlags: RiskFlag[] = [
  {
    id: "r1",
    level: "red",
    title: "Kitchen supply is excluded",
    explanation: "The quote includes fitting but not supply of kitchen units or appliances. This can create a major budget gap.",
    action: "Confirm who supplies each item and add a separate allowance before signing.",
  },
  {
    id: "r2",
    level: "amber",
    title: "Contractor design items need clearer ownership",
    explanation: "Roof lantern supports and drainage solution appear partly contractor-designed.",
    action: "Ask the builder and architect to list all contractor design items in writing.",
  },
  {
    id: "r3",
    level: "amber",
    title: "Payment schedule is slightly front-loaded",
    explanation: "The first two payments equal 30% of the contract sum before the extension is watertight.",
    action: "Request payments tied to objective milestones and evidence of completed work.",
  },
  {
    id: "r4",
    level: "green",
    title: "Core drawings are registered",
    explanation: "The drawing references and revisions are currently listed clearly.",
    action: "Keep the register updated whenever drawings change.",
  },
];

export const aiMessages: AiMessage[] = [
  {
    id: "a1",
    role: "assistant",
    content: "I can help you turn project facts into clear questions, email drafts, checklists and evidence summaries. I will not provide legal advice or invent contract terms.",
  },
];
