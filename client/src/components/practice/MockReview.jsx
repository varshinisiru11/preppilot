import { Link } from 'react-router-dom';
import PageHeader from '../PageHeader';
import DifficultyBadge from './DifficultyBadge';
import KeywordChips from './KeywordChips';
import ModelAnswer from './ModelAnswer';
import ScoreRing, { scoreColor } from './ScoreRing';
import { formatClock } from '../../utils/format';

const verdict = (score) => {
  if (score >= 80) return 'Excellent. You covered nearly every key idea.';
  if (score >= 60) return 'Solid. Review the missed ideas below to close the gaps.';
  if (score >= 40) return 'A decent start. Study the model answers and try again.';
  return 'Keep going. Read the model answers, then retry the topics you missed.';
};

export default function MockReview({ review }) {
  const answered = review.items.filter((item) => item.answered).length;
  const totalTime = review.items.reduce((sum, item) => sum + item.timeSec, 0);

  return (
    <>
      <PageHeader
        title="Mock interview results"
        subtitle={`${review.category === 'All' ? 'All topics' : review.category} · ${review.items.length} questions`}
        actions={
          <>
            <Link
              to="/mock"
              className="inline-flex h-11 items-center rounded-control bg-primary px-4 text-sm font-medium text-white hover:brightness-110"
            >
              Start another
            </Link>
            <Link
              to="/"
              className="inline-flex h-11 items-center rounded-control border border-border bg-surface px-4 text-sm font-medium hover:bg-bg"
            >
              Dashboard
            </Link>
          </>
        }
      />

      <section className="mb-6 flex flex-wrap items-center gap-6 rounded-card border border-border bg-surface p-5 shadow-soft">
        <ScoreRing score={review.score} size={112} label="Overall score" />
        <div>
          <p className="font-display text-lg font-semibold">{verdict(review.score)}</p>
          <p className="mt-1 text-sm text-muted">
            Answered {answered} of {review.items.length} · Total time {formatClock(totalTime)}
          </p>
        </div>
      </section>

      <ol className="space-y-3">
        {review.items.map((item, index) => (
          <li
            key={item.questionId}
            className="rounded-card border border-border bg-surface p-4 shadow-soft"
          >
            <details>
              <summary className="flex cursor-pointer list-none items-start gap-3">
                <span
                  className="mt-0.5 w-12 shrink-0 text-sm font-semibold tabular-nums"
                  style={{ color: scoreColor(item.score) }}
                >
                  {item.score}%
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold">
                    {index + 1}. {item.question}
                  </span>
                  <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted">
                    {item.category}
                    <DifficultyBadge level={item.difficulty} />
                    {!item.answered && <span>Not answered</span>}
                  </span>
                </span>
                <span className="text-xs font-medium text-brand">Details</span>
              </summary>
              <div className="mt-4 space-y-4">
                <div className="rounded-control border border-border bg-bg p-3">
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                    Your answer
                  </p>
                  <p className="whitespace-pre-line text-sm">
                    {item.answerText.trim() || 'No answer written.'}
                  </p>
                </div>
                <KeywordChips matched={item.matched} missed={item.missed} />
                <ModelAnswer answer={item.modelAnswer} tips={item.tips} />
              </div>
            </details>
          </li>
        ))}
      </ol>
    </>
  );
}
