import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, BookmarkCheck, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../components/PageHeader';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import DifficultyBadge from '../components/practice/DifficultyBadge';
import ModelAnswer from '../components/practice/ModelAnswer';
import { useAsync } from '../hooks/useAsync';
import { useDebounce } from '../hooks/useDebounce';
import { getErrorMessage } from '../api/axios';
import { getMeta, listCompanies, listQuestions, toggleBookmark } from '../api/prep';

export default function Library() {
  const [search, setSearch] = useState('');
  const [searchParams] = useSearchParams();
  const [company, setCompany] = useState(searchParams.get('company') || '');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('all');
  const [savedOnly, setSavedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const debounced = useDebounce(search, 350);

  useEffect(() => {
    setPage(1);
  }, [debounced, category, difficulty, savedOnly, company]);

  const meta = useAsync((signal) => getMeta(signal), []);
  const companies = useAsync((signal) => listCompanies({}, signal), []);
  const list = useAsync(
    (signal) =>
      listQuestions(
        {
          search: debounced || undefined,
          category: category === 'All' ? undefined : category,
          company: company || undefined,
          difficulty: difficulty === 'all' ? undefined : difficulty,
          saved: savedOnly ? 'true' : undefined,
          page,
          limit: 12,
        },
        signal
      ),
    [debounced, category, difficulty, savedOnly, company, page]
  );

  const bookmark = async (item) => {
    try {
      const bookmarked = await toggleBookmark(item._id);
      list.setData({
        ...list.data,
        data: list.data.data.map((entry) =>
          entry._id === item._id ? { ...entry, bookmarked } : entry
        ),
      });
    } catch (err) {
      toast.error(getErrorMessage(err));
    }
  };

  const items = list.data?.data || [];
  const pagination = list.data?.pagination;

  return (
    <>
      <PageHeader
        title="Library"
        subtitle="Browse every question with its model answer. Save the ones you want to revisit."
      />

      <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <label className="block text-sm sm:col-span-2 lg:col-span-1">
          <span className="mb-1 block font-medium">Search</span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="e.g. closure, index, STAR"
              className="h-11 w-full rounded-control border border-border bg-surface pl-9 pr-3 text-sm outline-none"
            />
          </span>
        </label>
        <Select
          label="Company"
          name="library-company"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
        >
          <option value="">All companies</option>
          {(companies.data?.data || []).map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </Select>
        <Select
          label="Topic"
          name="library-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="All">All topics</option>
          {(meta.data?.categories || []).map((item) => (
            <option key={item.name} value={item.name}>
              {item.name} ({item.count})
            </option>
          ))}
        </Select>
        <Select
          label="Difficulty"
          name="library-difficulty"
          value={difficulty}
          onChange={(event) => setDifficulty(event.target.value)}
        >
          <option value="all">Any difficulty</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </Select>
        <label className="flex min-h-[44px] items-center gap-2 self-end text-sm">
          <input
            type="checkbox"
            checked={savedOnly}
            onChange={(event) => setSavedOnly(event.target.checked)}
            className="h-4 w-4"
          />
          Saved only
        </label>
      </div>

      {list.loading && !list.data && (
        <div className="flex justify-center py-16">
          <Spinner />
        </div>
      )}
      {list.error && <ErrorMessage message={list.error} onRetry={list.refetch} />}

      {list.data && items.length === 0 && (
        <p className="rounded-card border border-border bg-surface p-8 text-center text-sm text-muted">
          {savedOnly
            ? 'You have not saved any questions yet. Use the bookmark icon to save one.'
            : 'No questions match your search.'}
        </p>
      )}

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item._id}
            className="rounded-card border border-border bg-surface p-4 shadow-soft"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-brand">
                {item.category}
              </span>
              <DifficultyBadge level={item.difficulty} />
              {item.attempts > 0 && (
                <span className="text-xs text-muted">Last score {item.lastScore}%</span>
              )}
              <button
                type="button"
                onClick={() => bookmark(item)}
                aria-pressed={item.bookmarked}
                aria-label={item.bookmarked ? 'Remove from saved' : 'Save question'}
                className="ml-auto flex h-9 w-9 items-center justify-center rounded-control text-muted hover:bg-bg hover:text-text"
              >
                {item.bookmarked ? (
                  <BookmarkCheck className="h-5 w-5 text-brand" aria-hidden="true" />
                ) : (
                  <Bookmark className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
            <h2 className="mt-2 font-display text-base font-semibold">{item.question}</h2>
            <details className="group mt-3">
              <summary className="cursor-pointer text-sm font-medium text-brand">
                Show model answer
              </summary>
              <div className="mt-3">
                <ModelAnswer answer={item.answer} tips={item.tips} />
              </div>
            </details>
          </li>
        ))}
      </ul>

      {pagination && pagination.pages > 1 && (
        <nav aria-label="Pagination" className="mt-6 flex items-center justify-center gap-3">
          <Button
            variant="secondary"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((value) => value - 1)}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            Previous
          </Button>
          <span className="text-sm text-muted">
            Page {pagination.page} of {pagination.pages}
          </span>
          <Button
            variant="secondary"
            size="sm"
            disabled={page >= pagination.pages}
            onClick={() => setPage((value) => value + 1)}
          >
            Next
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </nav>
      )}
    </>
  );
}
