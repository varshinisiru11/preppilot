import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import PageHeader from '../components/PageHeader';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import Spinner from '../components/ui/Spinner';
import { scoreColor } from '../components/practice/ScoreRing';
import { useAsync } from '../hooks/useAsync';
import { getErrorMessage } from '../api/axios';
import { getCompany, getMeta, listMocks, startMock } from '../api/prep';
import { MOCK_COUNTS, MOCK_SECONDS } from '../utils/constants';
import { formatRelative } from '../utils/format';

export default function MockSetup() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const company = params.get('company') || '';
  const meta = useAsync((signal) => getMeta(signal), []);
  const companyInfo = useAsync(
    (signal) => (company ? getCompany(company, signal) : Promise.resolve(null)),
    [company]
  );
  const topics = companyInfo.data ? companyInfo.data.topics : meta.data?.categories || [];
  const history = useAsync((signal) => listMocks(signal), []);
  const [form, setForm] = useState({
    category: 'All',
    difficulty: 'all',
    count: 5,
    secondsPerQuestion: 120,
  });
  const [starting, setStarting] = useState(false);

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const start = async (event) => {
    event.preventDefault();
    setStarting(true);
    try {
      const data = await startMock({
        category: form.category,
        company: company || undefined,
        difficulty: form.difficulty,
        count: Number(form.count),
        secondsPerQuestion: Number(form.secondsPerQuestion),
      });
      navigate(`/mock/${data.session.id}`);
    } catch (err) {
      toast.error(getErrorMessage(err));
      setStarting(false);
    }
  };

  const minutes = Math.round((Number(form.count) * Number(form.secondsPerQuestion)) / 60);

  return (
    <>
      <PageHeader
        title="Mock interview"
        subtitle="A timed set of questions with no hints. You get your score and full review at the end."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        <form
          onSubmit={start}
          className="space-y-4 rounded-card border border-border bg-surface p-5 shadow-soft"
        >
          <h2 className="font-display text-base font-semibold">Set up your interview</h2>
          {company && (
            <p className="rounded-control bg-primary/10 px-3 py-2 text-sm text-brand">
              Questions will come from the topics {companyInfo.data ? companyInfo.data.name : 'this company'} usually tests.{' '}
              <Link to="/mock" className="underline">
                Clear
              </Link>
            </p>
          )}
          <Select label="Topic" name="mock-category" value={form.category} onChange={update('category')}>
            <option value="All">All topics</option>
            {topics.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.count})
              </option>
            ))}
          </Select>
          <Select
            label="Difficulty"
            name="mock-difficulty"
            value={form.difficulty}
            onChange={update('difficulty')}
          >
            <option value="all">Mixed</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </Select>
          <div className="grid gap-4 sm:grid-cols-2">
            <Select label="Questions" name="mock-count" value={form.count} onChange={update('count')}>
              {MOCK_COUNTS.map((count) => (
                <option key={count} value={count}>
                  {count} questions
                </option>
              ))}
            </Select>
            <Select
              label="Time per question"
              name="mock-seconds"
              value={form.secondsPerQuestion}
              onChange={update('secondsPerQuestion')}
            >
              {MOCK_SECONDS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item.label}
                </option>
              ))}
            </Select>
          </div>
          <p className="text-sm text-muted">
            About {minutes} minutes. When time runs out your answer is saved and the next
            question starts.
          </p>
          <Button type="submit" loading={starting} className="w-full">
            Start interview
          </Button>
        </form>

        <section
          aria-labelledby="history"
          className="rounded-card border border-border bg-surface p-5 shadow-soft"
        >
          <h2 id="history" className="mb-3 font-display text-base font-semibold">
            Your past interviews
          </h2>
          {history.loading && !history.data && <Spinner />}
          {history.data && history.data.length === 0 && (
            <p className="text-sm text-muted">Nothing here yet. Your first result will appear here.</p>
          )}
          <ul className="divide-y divide-border">
            {(history.data || []).map((item) => (
              <li key={item.id}>
                <Link to={`/mock/${item.id}`} className="flex items-center gap-3 py-2.5 hover:text-brand">
                  <span
                    className="w-12 text-sm font-semibold tabular-nums"
                    style={{ color: item.status === 'completed' ? scoreColor(item.score) : 'var(--muted)' }}
                  >
                    {item.status === 'completed' ? `${item.score}%` : '...'}
                  </span>
                  <span className="min-w-0 flex-1 text-sm">
                    {item.category === 'All' ? 'All topics' : item.category} · {item.questionCount} questions
                    {item.status !== 'completed' && (
                      <span className="ml-2 text-xs text-warning">In progress - resume</span>
                    )}
                  </span>
                  <span className="text-xs text-muted">{formatRelative(item.createdAt)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
