import { FilePlus2 } from "lucide-react";
import { Button } from "./button";

export function EmptyState({ title, description, action }: { title: string; description: string; action: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
      <FilePlus2 className="mx-auto h-8 w-8 text-slate-400" />
      <h3 className="mt-3 text-base font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-600">{description}</p>
      <Button className="mt-4" variant="secondary" size="sm">{action}</Button>
    </div>
  );
}
