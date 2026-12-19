import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Clock, SkipForward } from 'lucide-react';
import { toast } from 'sonner';
import { announceProgress } from '../components/level/announce';
import PageHeader from '../components/PageHeader';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import DifficultyBadge from '../components/practice/DifficultyBadge';
import ScoreRing from '../components/practice/ScoreRing';
import KeywordChips from '../components/practice/KeywordChips';
import ModelAnswer from '../components/practice/ModelAnswer';
import { useAsync } from '../hooks/useAsync';
import { getErrorMessage } from '../api/axios';
import {
  getCompany,
  getMeta,
  nextQuestion,
  rateAttempt,
  submitAttempt,
  toggleBookmark,
} from '../api/prep';
import { SELF_RATINGS } from '../utils/constants';
import { formatClock } from '../utils/format';

export default function Practice() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const difficulty = params.get('difficulty') || 'all';
  const company = params.get('company') || '';
  const meta = useAsync((signal) => getMeta(signal), []);
  const companyInfo = useAsync(
    (signal) => (company ? getCompany(company, signal) : Promise.resolve(null)),
    [company]
  );
  const topics = companyInfo.data ? companyInfo.data.topics : meta.data?.categories || [];

  const [question, setQuestion] = useState(null);
  const [remaining, setRemaining] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [rating, setRating] = useState(null);

  const load = useCallback(
    async (exclude) => {
      setLoading(true);
      setError(null);
      setResult(null);
      setAnswer('');
      setSeconds(0);
      setRating(null);
      try {
        const data = await nextQuestion({ category, difficulty, company: company || undefined, exclude });
        setQuestion(data.question);
        setRemaining(data.remaining);
      } catch (err) {
        setQuestion(null);
        setError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    },
    [category, difficulty, company]
  );

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (!question || result) return undefined;
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, [question, result]);

  const setFilter = (key, value) => {
    const next = new URLSearchParams(params);
    if (value === 'All' || value === 'all' || value === '') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const submit = async () => {
    setSubmitting(true);
    try {
      const data = await submitAttempt({
        questionId: question._id,
        answerText: answer,
        timeSec: seconds,
      });
      announceProgress(data.progress);
      setResult(data);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  const rate = async (value) => {
    setRating(value);
    try {
      await rateAttempt(result.attempt.id, value);
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const bookmark = async () => {
    try {
      const bookmarked = await toggleBookmark(question._id);
      setQuestion((current) => ({ ...current, bookmarked }));
      toast.success(bookmarked ? 'Saved to your library' : 'Removed from saved');
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const onKeyDown = (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key === 'Enter' && !submitting) {
      event.preventDefault();
      submit();
    }
  };

  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  return (
    <>
      <PageHeader
        title="Practice"
        subtitle="Write your answer as you would say it in an interview, then compare it with the model answer."
      />

      {company && (
        <p className="mb-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-brand">
            Preparing for {companyInfo.data ? companyInfo.data.name : '...'}
          </span>
          <button type="button" className="text-muted underline" onClick={() => setFilter('company', '')}>
            Clear company
          </button>
        </p>
      )}

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:max-w-xl">
        <Select
          label="Topic"
          name="category"
          value={category}
          onChange={(event) => setFilter('category', event.target.value)}
        >
          <option value="All">All topics</option>
          {topics.map((item) => (
            <option key={item.name} value={item.name}>
              {item.name} ({item.count})
            </option>
          ))}
        </Select>
        <Select
          label="Difficulty"
          name="difficulty"
          value={difficulty}
          onChange={(event) => setFilter('difficulty', event.target.value)}
        >
          <option value="all">Any difficulty</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </Select>
      </div>

      {loading && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}

      {!loading && error && <ErrorMessage message={error} onRetry={() => load()} />}

      {!loading && question && (
        <div className="space-y-4">
          <section
            aria-labelledby="question-title"
            className="rounded-card border border-border bg-surface p-5 shadow-soft"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-brand">
                {question.category}
              </span>
              <DifficultyBadge level={question.difficulty} />
              {question.attempts > 0 && (
                <span className="text-xs text-muted">
                  Tried {question.attempts}x · last score {question.lastScore}%
                </span>
              )}
              <div className="ml-auto flex items-center gap-3">
                {!result && (
                  <span
                    className="inline-flex items-center gap-1 text-sm tabular-nums text-muted"
                    aria-label={`Time spent ${formatClock(seconds)}`}
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    {formatClock(seconds)}
                  </span>
                )}
                <button
                  type="button"
                  onClick={bookmark}
                  aria-pressed={Boolean(question.bookmarked)}
                  aria-label={question.bookmarked ? 'Remove from saved' : 'Save question'}
                  className="flex h-9 w-9 items-center justify-center rounded-control text-muted hover:bg-bg hover:text-text"
                >
                  {question.bookmarked ? (
                    <BookmarkCheck className="h-5 w-5 text-brand" aria-hidden="true" />
                  ) : (
                    <Bookmark className="h-5 w-5" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>
            <h2 id="question-title" className="mt-3 font-display text-xl font-semibold">
              {question.question}
            </h2>

            {!result ? (
              <div className="mt-4">
                <label htmlFor="answer" className="sr-only">
                  Your answer
                </label>
                <textarea
                  id="answer"
                  value={answer}
                  onChange={(event) => setAnswer(event.target.value)}
                  onKeyDown={onKeyDown}
                  rows={9}
                  maxLength={4000}
                  placeholder="Type your answer here. Explain it in your own words and add an example."
                  className="w-full rounded-control border border-border bg-bg p-3 text-sm leading-relaxed outline-none"
                />
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs text-muted">
                    {wordCount} words · Ctrl+Enter to submit
                  </span>
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => load(question._id)}>
                      <SkipForward className="h-4 w-4" aria-hidden="true" />
                      Skip
                    </Button>
                    <Button onClick={submit} loading={submitting}>
                      Submit answer
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-4 rounded-control border border-border bg-bg p-3">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted">
                  Your answer
                </p>
                <p className="whitespace-pre-line text-sm">
                  {answer.trim() || 'No answer written.'}
                </p>
              </div>
            )}
          </section>

          {result && (
            <section
              aria-label="Feedback"
              className="space-y-5 rounded-card border border-border bg-surface p-5 shadow-soft"
            >
              <div className="flex flex-wrap items-center gap-5">
                <ScoreRing score={result.feedback.score} />
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-semibold">Your feedback</h3>
                  <ul className="mt-1 space-y-1 text-sm text-muted">
                    {result.feedback.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-muted">
                    The score shows how many key ideas your answer covers. It is a study aid,
                    not a grade. A good answer in different words can score lower.
                  </p>
                </div>
              </div>

              <KeywordChips matched={result.feedback.matched} missed={result.feedback.missed} />
              <ModelAnswer answer={result.answer} tips={result.tips} />

              <div>
                <p className="mb-2 text-sm font-medium">How did that feel?</p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Rate yourself">
                  {SELF_RATINGS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => rate(item.value)}
                      aria-pressed={rating === item.value}
                      className={`min-h-[44px] rounded-control border px-4 text-sm font-medium transition ${
                        rating === item.value
                          ? 'border-primary bg-primary/10 text-brand'
                          : 'border-border bg-surface hover:bg-bg'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-border pt-4">
                <p className="text-xs text-muted">
                  {remaining && remaining.unseen > 0
                    ? `${Math.max(0, remaining.unseen - 1)} new questions left in this selection`
                    : 'You have seen every question here. We will bring back the weak ones.'}
                </p>
                <Button onClick={() => load(question._id)}>Next question</Button>
              </div>
            </section>
          )}
        </div>
      )}
    </>
  );
}
