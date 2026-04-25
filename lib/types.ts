export type RiskLevel = "green" | "amber" | "red";

export type Project = {
  id: string;
  name: string;
  projectType: string;
  propertyAddress: string;
  estimatedValue: number;
  contractRoute: "Homeowner route" | "Minor Works route" | "Minor Works with contractor design" | "Professional advice required";
  contractSum: number;
  contingency: number;
  vatStatus: "VAT included" | "VAT excluded" | "VAT unclear";
  startDate: string;
  targetCompletionDate: string;
  forecastCompletionDate: string;
  healthScore: number;
  readinessScore: number;
  hasArchitect: boolean;
  contractorDesign: boolean;
  quoteBasis: "fixed price" | "estimate" | "day rate" | "mixed";
};

export type Party = {
  id: string;
  role: "homeowner" | "builder" | "architect" | "structural engineer" | "building control" | "insurer" | "other";
  name: string;
  organisation?: string;
  email?: string;
  phone?: string;
};

export type Document = {
  id: string;
  name: string;
  tag: "quote" | "invoice" | "drawing" | "specification" | "photo" | "email" | "whatsapp" | "planning" | "building control" | "insurance" | "structural engineer" | "other";
  uploadedAt: string;
  status: "available" | "missing" | "needs review";
};

export type ScopeItem = {
  id: string;
  area: string;
  description: string;
  included: boolean;
  risk: RiskLevel;
};

export type RegisterItem = {
  id: string;
  reference: string;
  title: string;
  revision: string;
  date: string;
  status: "current" | "superseded" | "missing";
};

export type PaymentScheduleItem = {
  id: string;
  milestone: string;
  dueDate: string;
  amount: number;
  status: "not due" | "due" | "paid" | "disputed";
};

export type Invoice = {
  id: string;
  reference: string;
  date: string;
  amount: number;
  status: "pending" | "approved" | "paid" | "disputed";
  linkedMilestone?: string;
};

export type Payment = {
  id: string;
  date: string;
  amount: number;
  method: "bank transfer" | "card" | "cash" | "other";
  note: string;
};

export type Variation = {
  id: string;
  title: string;
  category: "homeowner requested" | "contractor requested" | "necessary" | "optional" | "unknown";
  description: string;
  costImpact: number;
  timeImpactDays: number;
  status: "draft" | "sent to builder" | "approved" | "rejected" | "needs clarification";
  evidence: string[];
};

export type DelayEvent = {
  id: string;
  title: string;
  cause: "contractor delay" | "homeowner decision delay" | "variation delay" | "weather" | "materials/supply chain" | "third-party approval" | "building control/planning" | "unknown";
  startDate: string;
  endDate?: string;
  evidenceCount: number;
  summary: string;
  status: "open" | "closed" | "needs evidence";
};

export type SnagItem = {
  id: string;
  location: string;
  issue: string;
  responsibleParty: string;
  targetFixDate: string;
  status: "open" | "in progress" | "fixed" | "disputed";
  photoCount: number;
};

export type RiskFlag = {
  id: string;
  level: RiskLevel;
  title: string;
  explanation: string;
  action: string;
};

export type AiMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
};
