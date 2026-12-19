import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProgress } from '../../api/prep';
import { useAsync } from '../../hooks/useAsync';
import { PROGRESS_EVENT } from './announce';
import XpBar from './XpBar';

export default function XpChip() {
  const { data, refetch } = useAsync((signal) => getProgress(signal), []);
  useEffect(() => {
    window.addEventListener(PROGRESS_EVENT, refetch);
    return () => window.removeEventListener(PROGRESS_EVENT, refetch);
  }, [refetch]);
  if (!data) return null;
  return (
    <Link
      to="/journey"
      aria-label={`Level ${data.level}, ${data.xp} XP. Open your journey`}
      className="hidden items-center gap-2 rounded-full border border-border bg-surface py-1 pl-1 pr-3 sm:flex"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-white">
        {data.level}
      </span>
      <span className="w-20">
        <XpBar pct={data.pct} label="Progress to next level" className="h-1.5" />
      </span>
      <span className="text-xs font-semibold tabular-nums text-muted">{data.xp} XP</span>
    </Link>
  );
}
