import { Check, Minus } from 'lucide-react';

// Static sample of the feedback card, shown on the login and register screens.
export default function AuthPreview() {
  return (
    <div className="max-w-md rounded-card bg-white/95 p-4 text-slate-900 shadow-lift">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        JavaScript · medium
      </p>
      <p className="mt-1 font-display text-base font-semibold">What is a closure in JavaScript?</p>
      <div className="mt-3 flex items-center gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-emerald-500 font-display text-sm font-bold">
          83%
        </span>
        <p className="text-sm text-slate-600">Great coverage of the key ideas.</p>
      </div>
      <ul className="mt-3 flex flex-wrap gap-1.5 text-xs font-medium">
        {['function', 'lexical scope', 'variable'].map((item) => (
          <li
            key={item}
            className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-emerald-700"
          >
            <Check className="h-3 w-3" aria-hidden="true" /> {item}
          </li>
        ))}
        <li className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-amber-700">
          <Minus className="h-3 w-3" aria-hidden="true" /> memoization
        </li>
      </ul>
    </div>
  );
}
