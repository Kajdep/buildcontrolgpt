import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const prompt = typeof body.prompt === "string" ? body.prompt : "";

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      mode: "mock",
      content: buildMockResponse(prompt),
    });
  }

  return NextResponse.json({
    mode: "placeholder",
    content: buildMockResponse(prompt) + "\n\nAI provider key detected. Replace this placeholder with your preferred model call in app/api/ai/route.ts.",
  });
}

function buildMockResponse(prompt: string) {
  const lower = prompt.toLowerCase();

  if (lower.includes("cost")) {
    return `Facts:\n- Original contract sum: £78,000.\n- Approved variation example: larger roof lantern.\n- Pending items need clarification before being treated as approved.\n\nAssumptions:\n- Pending variations may become payable only if clearly agreed.\n\nSuggested next steps:\n1. Ask the builder to separate approved and pending extras.\n2. Do not pay for unclear variations without written cost and time impact.\n3. Keep invoices, proof of payment and milestone evidence together.`;
  }

  if (lower.includes("delay")) {
    return `Facts:\n- Current demo forecast is later than the original target completion date.\n- At least one delay item needs better evidence.\n\nAssumptions:\n- The builder has not yet supplied a revised programme.\n\nSuggested next steps:\n1. Ask for a revised programme.\n2. Record exact affected dates.\n3. Attach photos, messages and supplier notices.\n4. Ask a professional to review any disputed entitlement or responsibility.`;
  }

  if (lower.includes("builder") || lower.includes("message")) {
    return `Draft message:\n\nHi Pat,\n\nThanks for the update. For my records, please could you confirm the cost impact, time impact and reason for the item before I treat it as approved. Please also attach any quote, photo or drawing reference that supports it.\n\nI am trying to keep the project record clear so there is no confusion later.\n\nThanks,\nAlex`;
  }

  return `I can help with a plain-English, evidence-focused output.\n\nFacts:\n- This is a homeowner project record.\n- I should use your project data where available.\n\nAssumptions:\n- You want practical drafting or organisation, not legal advice.\n\nSuggested next steps:\n- Confirm missing dates, amounts and documents.\n- Separate facts from assumptions.\n- Ask a qualified adviser to review complex or disputed points.\n\nYour request: ${prompt || "No prompt supplied."}`;
}
