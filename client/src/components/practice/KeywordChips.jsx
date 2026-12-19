import { Check, Minus } from 'lucide-react';

export default function KeywordChips({ matched = [], missed = [] }) {
  return (
    <div className="space-y-3">
      {matched.length > 0 && (
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
            You covered
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {matched.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2.5 py-1 text-xs font-medium text-success"
              >
                <Check className="h-3 w-3" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
      {missed.length > 0 && (
        <div>
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted">
            Try to include
          </p>
          <ul className="flex flex-wrap gap-1.5">
            {missed.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-1 rounded-full bg-warning/10 px-2.5 py-1 text-xs font-medium text-warning"
              >
                <Minus className="h-3 w-3" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
