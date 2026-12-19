import { Link } from 'react-router-dom';
import { NotFound404 } from '../components/illustrations/Art';
import PageHeader from '../components/PageHeader';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <NotFound404 size={180} />
      <PageHeader title="Page not found" />
      <p className="-mt-4 max-w-md text-sm text-muted">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        to="/"
        className="inline-flex h-11 items-center rounded-control bg-primary px-4 text-sm font-medium text-white"
      >
        Back to dashboard
      </Link>
    </div>
  );
}
