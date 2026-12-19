import { Link } from 'react-router-dom';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CheckCircle2, Flame, Gauge, Timer } from 'lucide-react';
import { parseISO, format } from 'date-fns';
import PageHeader from '../components/PageHeader';
import Section from '../components/dashboard/Section';
import StatCard from '../components/dashboard/StatCard';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import DifficultyBadge from '../components/practice/DifficultyBadge';
import { scoreColor } from '../components/practice/ScoreRing';
import { useAsync } from '../hooks/useAsync';
import { useThemeColors } from '../hooks/useThemeColors';
import { useAuth } from '../context/AuthContext';
import { getStats } from '../api/prep';
import { formatRelative } from '../utils/format';

const linkPrimary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-control bg-primary px-4 text-sm font-medium text-white transition hover:brightness-110';
const linkSecondary =
  'inline-flex h-11 items-center justify-center gap-2 rounded-control border border-border bg-surface px-4 text-sm font-medium transition hover:bg-bg';

export default function Dashboard() {
  const { user } = useAuth();
  const colors = useThemeColors();
  const { data, loading, error, refetch } = useAsync((signal) => getStats(signal), []);
  const firstName = (user?.name || '').split(' ')[0];

  if (loading && !data) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }
  if (error && !data) return <ErrorMessage message={error} onRetry={refetch} />;

  const { totals, byCategory, activity, weakest, weakestCategory, recentMocks } = data;
  const isNew = totals.attempts === 0;
  const activityData = activity.map((item) => ({
    ...item,
    label: format(parseISO(item.date), 'd MMM'),
  }));
  const weakLink = weakestCategory
    ? `/practice?category=${encodeURIComponent(weakestCategory)}`
    : '/practice';

  return (
    <>
      <PageHeader
        title={firstName ? `Hi ${firstName}, ready to practise?` : 'Dashboard'}
        subtitle="Short, regular practice beats long cramming. Answer a few questions today."
        actions={
          <>
            <Link to="/practice" className={linkPrimary}>
              Practice a question
            </Link>
            <Link to="/mock" className={linkSecondary}>
              Start mock interview
            </Link>
          </>
        }
      />

      {isNew && (
        <div className="mb-6 rounded-card border border-primary/30 bg-primary/10 p-5">
          <h2 className="font-display text-lg font-semibold">Start with your first question</h2>
          <p className="mt-1 text-sm text-muted">
            Pick a topic, write your answer, and get instant feedback on the key ideas you
            covered. Your progress will appear here.
          </p>
          <Link to="/practice" className={`${linkPrimary} mt-4`}>
            Begin practice
          </Link>
        </div>
      )}

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard
          label="Questions practised"
          value={totals.practiced}
          hint={`of ${totals.bankSize} in the bank`}
          icon={CheckCircle2}
          color="var(--info)"
        />
        <StatCard
          label="Average score"
          value={totals.averageScore}
          suffix="%"
          hint="latest attempt per question"
          icon={Gauge}
          color="var(--success)"
        />
        <StatCard
          label="Day streak"
          value={totals.streak}
          hint={totals.streak > 0 ? 'keep it going' : 'practise today to start'}
          icon={Flame}
          color="var(--warning)"
        />
        <StatCard
          label="Mock interviews"
          value={totals.mocksCompleted}
          icon={Timer}
          color="var(--accent)"
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Section title="Mastery by topic" id="mastery">
          <ul className="space-y-3">
            {byCategory.map((item) => (
              <li key={item.category}>
                <div className="mb-1 flex items-baseline justify-between text-sm">
                  <Link
                    to={`/practice?category=${encodeURIComponent(item.category)}`}
                    className="font-medium hover:text-brand"
                  >
                    {item.category}
                  </Link>
                  <span className="text-xs text-muted">
                    {item.practiced}/{item.total} practised · {item.mastery}%
                  </span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-border"
                  role="progressbar"
                  aria-label={`${item.category} mastery`}
                  aria-valuenow={item.mastery}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full transition-[width] duration-500"
                    style={{
                      width: `${item.mastery}%`,
                      background: item.practiced ? scoreColor(item.mastery) : 'transparent',
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Practice in the last 14 days" id="activity">
          <div className="h-60" role="img" aria-label="Bar chart of questions answered per day">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={activityData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid stroke={colors.border} vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: colors.muted, fontSize: 11 }}
                  interval={1}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: colors.muted, fontSize: 11 }}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: colors.border, opacity: 0.4 }}
                  contentStyle={{
                    background: colors.surface,
                    border: `1px solid ${colors.border}`,
                    borderRadius: 8,
                    color: colors.text,
                  }}
                  formatter={(value) => [value, 'Answers']}
                />
                <Bar dataKey="count" fill={colors.primary} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Section>

        <Section title="Focus next" id="focus">
          {weakest.length === 0 ? (
            <p className="text-sm text-muted">
              {isNew
                ? 'Answer a few questions and your weak spots will show up here.'
                : 'No weak spots right now. Try a harder difficulty or a mock interview.'}
            </p>
          ) : (
            <>
              <ul className="divide-y divide-border">
                {weakest.map((item) => (
                  <li key={item.questionId} className="flex items-start gap-3 py-2.5">
                    <span
                      className="mt-0.5 rounded-full px-2 py-0.5 text-xs font-semibold"
                      style={{ color: scoreColor(item.score) }}
                    >
                      {item.score}%
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium">{item.question}</p>
                      <p className="text-xs text-muted">{item.category}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link to={weakLink} className={`${linkSecondary} mt-3`}>
                Practise {weakestCategory || 'weak topics'}
              </Link>
            </>
          )}
        </Section>

        <Section title="Recent mock interviews" id="mocks">
          {recentMocks.length === 0 ? (
            <p className="text-sm text-muted">
              No mock interviews yet. A mock is a timed set of questions that ends with a score
              and full review.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {recentMocks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={`/mock/${item.id}`}
                    className="flex items-center gap-3 py-2.5 hover:text-brand"
                  >
                    <span
                      className="w-12 text-sm font-semibold tabular-nums"
                      style={{ color: scoreColor(item.score) }}
                    >
                      {item.score}%
                    </span>
                    <span className="min-w-0 flex-1 text-sm">
                      {item.category === 'All' ? 'All topics' : item.category} ·{' '}
                      {item.questionCount} questions
                    </span>
                    {item.difficulty !== 'all' && <DifficultyBadge level={item.difficulty} />}
                    <span className="hidden text-xs text-muted sm:block">
                      {formatRelative(item.completedAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      </div>
    </>
  );
}
