import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import { useAsync } from '../hooks/useAsync';
import { useDebounce } from '../hooks/useDebounce';
import { listCompanies } from '../api/prep';

export const TIER_LABELS = { easy: 'Beginner friendly', medium: 'Moderate bar', hard: 'High bar' };

const initials = (name) => {
  const words = name.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean);
  return (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
};
const hueOf = (name) => [...name].reduce((h, c) => (h * 31 + c.charCodeAt(0)) % 360, 7);

export function CompanyAvatar({ name, className = 'h-11 w-11 text-base' }) {
  const hue = hueOf(name);
  return (
    <span
      aria-hidden="true"
      style={{
        background: `linear-gradient(135deg, hsl(${hue} 70% 52%), hsl(${(hue + 40) % 360} 75% 42%))`,
      }}
      className={`flex shrink-0 items-center justify-center rounded-control font-display font-bold tracking-tight text-white shadow-soft ${className}`}
    >
      {initials(name)}
    </span>
  );
}

export default function Companies() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const debounced = useDebounce(search, 300);
  const list = useAsync(
    (signal) => listCompanies({ search: debounced || undefined, type: type === 'All' ? undefined : type }, signal),
    [debounced, type]
  );

  const items = list.data?.data || [];
  const types = list.data?.types || [];
  const chipClass = (active) =>
    `min-h-[40px] rounded-full border px-3 text-sm font-medium ${
      active ? 'border-brand bg-primary/10 text-brand' : 'border-border bg-surface text-muted'
    }`;

  return (
    <>
      <PageHeader
        title="Companies"
        subtitle="Pick a company to see the rounds and topics it usually tests, then practise those questions."
      />

      <label className="mb-3 block max-w-md text-sm">
        <span className="mb-1 block font-medium">Search companies</span>
        <span className="relative block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="e.g. TCS, Amazon, Zoho"
            className="h-11 w-full rounded-control border border-border bg-surface pl-9 pr-3 text-sm outline-none"
          />
        </span>
      </label>

      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Company type">
        <button type="button" className={chipClass(type === 'All')} onClick={() => setType('All')}>
          All
        </button>
        {types.map((item) => (
          <button
            key={item.name}
            type="button"
            className={chipClass(type === item.name)}
            onClick={() => setType(item.name)}
          >
            {item.name} ({item.count})
          </button>
        ))}
      </div>

      {list.loading && !list.data && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}
      {list.error && <ErrorMessage message={list.error} onRetry={list.refetch} />}
      {list.data && items.length === 0 && (
        <p className="py-10 text-center text-sm text-muted">No companies match your search.</p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              to={`/companies/${item.slug}`}
              className="flex h-full flex-col gap-3 rounded-card border border-border bg-surface p-4 shadow-soft hover:border-brand"
            >
              <span className="flex items-center gap-3">
                <CompanyAvatar name={item.name} />
                <span className="min-w-0">
                  <span className="block truncate font-display font-semibold">{item.name}</span>
                  <span className="block text-xs text-muted">
                    {item.type} · {TIER_LABELS[item.tier]}
                  </span>
                </span>
              </span>
              <span className="line-clamp-2 text-sm text-muted">{item.summary}</span>
              <span className="mt-auto flex flex-wrap gap-1.5">
                {item.categories.slice(0, 4).map((name) => (
                  <span key={name} className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-brand">
                    {name}
                  </span>
                ))}
                {item.categories.length > 4 && (
                  <span className="px-1 text-xs text-muted">+{item.categories.length - 4}</span>
                )}
              </span>
              <span className="text-xs font-medium text-muted">{item.questionCount} practice questions</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
