import { Lightbulb } from 'lucide-react';

export default function ModelAnswer({ answer, tips }) {
  return (
    <div className="space-y-3">
      <div className="rounded-control border border-border bg-bg p-3">
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
          Model answer
        </p>
        <p className="whitespace-pre-line text-sm leading-relaxed">{answer}</p>
      </div>
      {tips && (
        <p className="flex gap-2 rounded-control bg-primary/10 px-3 py-2 text-sm">
          <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
          <span>{tips}</span>
        </p>
      )}
    </div>
  );
}
