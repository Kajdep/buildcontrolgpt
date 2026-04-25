"use client";

import { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/field";
import type { AiMessage } from "@/lib/types";

const actions = [
  "Draft a polite message to my builder",
  "Explain this invoice",
  "What is missing before I sign?",
  "Summarise my cost position",
  "Summarise my delay position",
  "Create a weekly progress report",
  "Create questions for my architect/surveyor/solicitor",
];

export function AiAssistant({ initialMessages }: { initialMessages: AiMessage[] }) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(prompt: string) {
    if (!prompt.trim()) return;
    const userMessage: AiMessage = { id: crypto.randomUUID(), role: "user", content: prompt };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setLoading(true);
    try {
      const response = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
      const data = await response.json();
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: data.content }]);
    } catch {
      setMessages((current) => [...current, { id: crypto.randomUUID(), role: "assistant", content: fallbackAnswer(prompt) }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_22rem]">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle>AI Assistant</CardTitle>
              <CardDescription>Drafts messages, summaries and checklists from project data. Uses mock responses unless an API key is configured.</CardDescription>
            </div>
            <Badge tone="purple">guardrailed</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="h-[30rem] space-y-3 overflow-y-auto rounded-3xl bg-slate-50 p-4">
            {messages.map((message) => <MessageBubble key={message.id} message={message} />)}
            {loading ? <div className="max-w-[80%] rounded-2xl bg-white p-3 text-sm text-slate-600 ring-1 ring-slate-100">Thinking in demo mode...</div> : null}
          </div>
          <div className="flex flex-col gap-3 md:flex-row">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for a message, summary, checklist or questions for an adviser..." className="min-h-20" />
            <Button className="md:self-end" onClick={() => send(input)}><Send className="mr-2 h-4 w-4" />Send</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Predefined actions</CardTitle>
          <CardDescription>Safe homeowner-friendly actions with plain-English outputs.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {actions.map((action) => <button key={action} onClick={() => send(action)} className="focus-ring flex w-full items-center gap-3 rounded-2xl bg-slate-50 p-3 text-left text-sm font-semibold text-slate-700 hover:bg-mist"><Sparkles className="h-4 w-4 text-ink" />{action}</button>)}
        </CardContent>
      </Card>
    </div>
  );
}

function MessageBubble({ message }: { message: AiMessage }) {
  return (
    <div className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[85%] rounded-2xl p-3 text-sm leading-6 ${message.role === "user" ? "bg-ink text-white" : "bg-white text-slate-700 ring-1 ring-slate-100"}`}>
        {message.role === "assistant" ? <div className="mb-2 flex items-center gap-2 font-bold text-ink"><Bot className="h-4 w-4" />Assistant</div> : null}
        <div className="whitespace-pre-wrap">{message.content}</div>
      </div>
    </div>
  );
}

function fallbackAnswer(prompt: string) {
  return `Facts I can use: this is a domestic rear-extension project with a £78,000 contract sum, pending variations and some delay evidence gaps.\n\nAssumption: you want a practical draft or checklist, not legal advice.\n\nSuggested next steps:\n- Keep the message factual and calm.\n- Ask for cost and time impact in writing before approving changes.\n- Attach or reference photos, quotes, invoice references and dates.\n- Ask a professional to review if the matter is disputed or high value.\n\nPrompt received: ${prompt}`;
}
