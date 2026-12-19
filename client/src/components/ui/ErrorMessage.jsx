import { ErrorState } from '../illustrations/Art';
import Button from './Button';

export default function ErrorMessage({ message = 'Something went wrong', onRetry }) {
  return (
    <div className="flex flex-col items-center gap-3 py-10 text-center" role="alert">
      <ErrorState size={120} />
      <p className="text-sm text-muted">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
