import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Clock } from 'lucide-react';
import { toast } from 'sonner';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import DifficultyBadge from '../components/practice/DifficultyBadge';
import MockReview from '../components/practice/MockReview';
import { useAsync } from '../hooks/useAsync';
import { usePageTitle } from '../hooks/usePageTitle';
import { getErrorMessage } from '../api/axios';
import { finishMock, getMock, saveMockAnswer } from '../api/prep';
import { formatClock } from '../utils/format';

function Runner({ data, onFinished }) {
  usePageTitle('Mock interview');
  const { session, questions, answered } = data;
  const firstOpen = Math.max(
    0,
    questions.findIndex((item) => !answered.includes(String(item._id)))
  );
  const [index, setIndex] = useState(firstOpen);
  const [text, setText] = useState('');
  const [remaining, setRemaining] = useState(session.secondsPerQuestion);
  const [busy, setBusy] = useState(false);
  const startedAt = useRef(Date.now());
  const textRef = useRef('');
  const busyRef = useRef(false);
  textRef.current = text;

  const advance = useCallback(
    async (finishNow = false) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setBusy(true);
      try {
        const current = questions[index];
        const timeSec = Math.round((Date.now() - startedAt.current) / 1000);
        await saveMockAnswer(session.id, {
          questionId: current._id,
          answerText: textRef.current,
          timeSec,
        });
        const isLast = index >= questions.length - 1;
        if (isLast || finishNow) {
          const review = await finishMock(session.id);
          onFinished(review);
          return;
        }
        setIndex(index + 1);
        setText('');
        setRemaining(session.secondsPerQuestion);
        startedAt.current = Date.now();
      } catch (err) {
        toast.error(getErrorMessage(err));
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [index, questions, session, onFinished]
  );

  const advanceRef = useRef(advance);
  advanceRef.current = advance;

  useEffect(() => {
    const timer = setInterval(() => setRemaining((value) => value - 1), 1000);
    return () => clearInterval(timer);
  }, [index]);

  useEffect(() => {
    if (remaining <= 0) advanceRef.current();
  }, [remaining]);

  const current = questions[index];
  const low = remaining <= 15;
  const isLast = index >= questions.length - 1;
  const progress = ((index + (busy ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-medium">
          Question {index + 1} of {questions.length}
        </p>
        <span
          className={`inline-flex items-center gap-1 font-display text-lg font-bold tabular-nums ${low ? 'text-danger' : ''}`}
          role="timer"
          aria-label={`Time left ${formatClock(remaining)}`}
        >
          <Clock className="h-5 w-5" aria-hidden="true" />
          {formatClock(remaining)}
        </span>
      </div>
      <div className="mb-5 h-1.5 overflow-hidden rounded-full bg-border" aria-hidden="true">
        <div className="h-full rounded-full bg-primary transition-[width]" style={{ width: `${progress}%` }} />
      </div>

      <section className="rounded-card border border-border bg-surface p-5 shadow-soft">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-brand">
            {current.category}
          </span>
          <DifficultyBadge level={current.difficulty} />
        </div>
        <h2 className="mt-3 font-display text-xl font-semibold">{current.question}</h2>
        <label htmlFor="mock-answer" className="sr-only">
          Your answer
        </label>
        <textarea
          id="mock-answer"
          value={text}
          onChange={(event) => setText(event.target.value)}
          rows={10}
          maxLength={4000}
          autoFocus
          placeholder="Answer as if the interviewer is in front of you."
          className="mt-4 w-full rounded-control border border-border bg-bg p-3 text-sm leading-relaxed outline-none"
        />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <Button variant="ghost" onClick={() => advance(true)} disabled={busy}>
            End and see results
          </Button>
          <Button onClick={() => advance(false)} loading={busy}>
            {isLast ? 'Finish interview' : 'Save and next'}
          </Button>
        </div>
      </section>
    </div>
  );
}

export default function MockSession() {
  const { id } = useParams();
  const { data, loading, error, refetch } = useAsync((signal) => getMock(id, signal), [id]);
  const [finished, setFinished] = useState(null);

  if (finished) return <MockReview review={finished} />;
  if (loading && !data) {
    return (
      <div className="flex justify-center py-24">
        <Spinner />
      </div>
    );
  }
  if (error && !data) {
    return (
      <>
        <ErrorMessage message={error} onRetry={refetch} />
        <p className="text-center text-sm">
          <Link to="/mock" className="text-brand hover:underline">
            Back to mock interviews
          </Link>
        </p>
      </>
    );
  }
  if (data.review) return <MockReview review={data.review} />;
  return <Runner data={data} onFinished={setFinished} />;
}
