import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, MessageSquareText, Timer } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import { useAsync } from '../hooks/useAsync';
import { getCompany } from '../api/prep';
import { CompanyAvatar, TIER_LABELS } from './Companies';

const actionClass =
  'inline-flex min-h-[44px] items-center gap-2 rounded-control border border-border bg-surface px-4 text-sm font-medium hover:border-brand';

export default function CompanyDetail() {
  const { slug } = useParams();
  const state = useAsync((signal) => getCompany(slug, signal), [slug]);
  const company = state.data;

  if (state.loading && !company) {
    return (
      <div className="flex justify-center py-16">
        <Spinner />
      </div>
    );
  }
  if (state.error || !company) {
    return <ErrorMessage message={state.error || 'Company not found'} onRetry={state.refetch} />;
  }

  return (
    <>
      <Link to="/companies" className="mb-3 inline-flex items-center gap-1 text-sm text-muted hover:text-brand">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All companies
      </Link>

      <PageHeader
        title={company.name}
        subtitle={`${company.type} · ${TIER_LABELS[company.tier]} · ${company.questionCount} practice questions`}
        actions={
          <>
            <Link to={`/practice?company=${company.slug}`} className={actionClass}>
              <MessageSquareText className="h-4 w-4" aria-hidden="true" />
              Practise
            </Link>
            <Link to={`/mock?company=${company.slug}`} className={actionClass}>
              <Timer className="h-4 w-4" aria-hidden="true" />
              Mock interview
            </Link>
            <Link to={`/library?company=${company.slug}`} className={actionClass}>
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Browse questions
            </Link>
          </>
        }
      />

      <section className="mb-4 flex items-start gap-3 rounded-card border border-border bg-surface p-5 shadow-soft">
        <CompanyAvatar name={company.name} className="h-12 w-12 text-lg" />
        <p className="text-sm">{company.summary}</p>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <section aria-labelledby="rounds" className="rounded-card border border-border bg-surface p-5 shadow-soft">
          <h2 id="rounds" className="mb-3 font-display text-base font-semibold">
            Typical interview rounds
          </h2>
          <ol className="space-y-3">
            {company.rounds.map((round, index) => (
              <li key={round} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-brand">
                  {index + 1}
                </span>
                {round}
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="topics" className="rounded-card border border-border bg-surface p-5 shadow-soft">
          <h2 id="topics" className="mb-3 font-display text-base font-semibold">
            Topics to prepare
          </h2>
          <ul className="divide-y divide-border">
            {company.topics.map((topic) => (
              <li key={topic.name}>
                <Link
                  to={`/practice?company=${company.slug}&category=${encodeURIComponent(topic.name)}`}
                  className="flex items-center justify-between gap-3 py-2.5 text-sm hover:text-brand"
                >
                  <span>{topic.name}</span>
                  <span className="text-xs text-muted">
                    {topic.count} questions{topic.hard ? ` · ${topic.hard} hard` : ''}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="tips"
          className="rounded-card border border-border bg-surface p-5 shadow-soft lg:col-span-2"
        >
          <h2 id="tips" className="mb-3 font-display text-base font-semibold">
            Preparation tips
          </h2>
          <ul className="list-disc space-y-2 pl-5 text-sm">
            {company.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>

      <p className="mt-4 text-xs text-muted">
        These are general patterns, not an official list. Hiring processes change every season, so confirm the
        current format on the company&apos;s careers page.
      </p>
    </>
  );
}
