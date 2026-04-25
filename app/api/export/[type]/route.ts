import { NextResponse } from "next/server";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { delayEvents, documents, drawings, paymentSchedule, riskFlags, sampleProject, snagItems, variations } from "@/lib/mock-data";
import { approvedVariationTotal, daysDelayed, forecastFinalCost, pendingVariationTotal } from "@/lib/calculations";
import { currency, shortDate } from "@/lib/utils";

export async function GET(_: Request, { params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const title = titleFor(type);
  const pdfDoc = await PDFDocument.create();
  const regular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const bold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  let page = pdfDoc.addPage([595.28, 841.89]);
  const margin = 52;
  let y = 790;

  function ensureSpace(height = 50) {
    if (y - height < 60) {
      page = pdfDoc.addPage([595.28, 841.89]);
      y = 790;
    }
  }

  function drawText(text: string, x: number, size = 10, font = regular, colour = rgb(0.12, 0.16, 0.23)) {
    const lines = wrapText(text, size, font, 490);
    for (const line of lines) {
      ensureSpace(18);
      page.drawText(line, { x, y, size, font, color: colour });
      y -= size + 6;
    }
  }

  function heading(text: string) {
    ensureSpace(42);
    y -= 12;
    page.drawText(text, { x: margin, y, size: 15, font: bold, color: rgb(0.08, 0.13, 0.24) });
    y -= 24;
  }

  page.drawText("BuildControl Companion", { x: margin, y, size: 12, font: bold, color: rgb(0.08, 0.13, 0.24) });
  y -= 34;
  page.drawText(title, { x: margin, y, size: 24, font: bold, color: rgb(0.08, 0.13, 0.24) });
  y -= 28;
  drawText("This pack is a practical project-management export. It is not legal advice and does not reproduce JCT contract wording. Use it alongside a legitimately purchased contract and professional advice where needed.", margin, 10, regular, rgb(0.34, 0.39, 0.48));

  heading("Project summary");
  drawText(`Project: ${sampleProject.name}`, margin, 11, bold);
  drawText(`Property: ${sampleProject.propertyAddress}`, margin);
  drawText(`Suggested route: ${sampleProject.contractRoute}`, margin);
  drawText(`Contract sum: ${currency(sampleProject.contractSum)} | Forecast final cost: ${currency(forecastFinalCost(sampleProject, variations))}`, margin);
  drawText(`Original completion: ${shortDate(sampleProject.targetCompletionDate)} | Forecast completion: ${shortDate(sampleProject.forecastCompletionDate)} | Days delayed: ${daysDelayed(sampleProject)}`, margin);

  if (["project-pack", "adviser-review-pack", "scope-of-works"].includes(type)) {
    heading("Readiness and risk flags");
    for (const risk of riskFlags) drawText(`${risk.level.toUpperCase()}: ${risk.title} — ${risk.action}`, margin);
  }

  if (["project-pack", "drawing-register", "adviser-review-pack"].includes(type)) {
    heading("Drawings/specification register");
    for (const drawing of drawings) drawText(`${drawing.reference} rev ${drawing.revision}: ${drawing.title} (${shortDate(drawing.date)})`, margin);
  }

  if (["project-pack", "payment-schedule", "adviser-review-pack"].includes(type)) {
    heading("Payment schedule");
    for (const item of paymentSchedule) drawText(`${item.milestone}: ${currency(item.amount)} due ${shortDate(item.dueDate)} — ${item.status}`, margin);
  }

  if (["project-pack", "variation-register", "weekly-progress-report", "adviser-review-pack"].includes(type)) {
    heading("Variation register");
    drawText(`Approved total: ${currency(approvedVariationTotal(variations))} | Pending total: ${currency(pendingVariationTotal(variations))}`, margin, 10, bold);
    for (const variation of variations) drawText(`${variation.status.toUpperCase()}: ${variation.title} — ${currency(variation.costImpact)}, ${variation.timeImpactDays} day(s). ${variation.description}`, margin);
  }

  if (["project-pack", "delay-timeline", "weekly-progress-report", "adviser-review-pack"].includes(type)) {
    heading("Delay evidence timeline");
    for (const event of delayEvents) drawText(`${event.title}: ${event.cause}, ${shortDate(event.startDate)}${event.endDate ? ` to ${shortDate(event.endDate)}` : " onwards"}. Evidence: ${event.evidenceCount}. Status: ${event.status}.`, margin);
  }

  if (["project-pack", "snagging-list", "weekly-progress-report", "adviser-review-pack"].includes(type)) {
    heading("Snagging list");
    for (const snag of snagItems) drawText(`${snag.location}: ${snag.issue}. Responsible: ${snag.responsibleParty}. Fix by ${shortDate(snag.targetFixDate)}. Status: ${snag.status}.`, margin);
  }

  if (["project-pack", "adviser-review-pack"].includes(type)) {
    heading("Documents");
    for (const doc of documents) drawText(`${doc.name} — ${doc.tag}, ${doc.status}`, margin);
  }

  const bytes = await pdfDoc.save();
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="buildcontrol-${type}.pdf"`,
    },
  });
}

function titleFor(type: string) {
  return type.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

function wrapText(text: string, size: number, font: { widthOfTextAtSize: (text: string, size: number) => number }, maxWidth: number) {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) current = next;
    else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}
