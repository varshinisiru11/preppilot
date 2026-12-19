import { Component } from 'react';
import { ErrorState } from './illustrations/Art';
import Button from './ui/Button';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, info) {
    // Console only: there is no remote logging in this project.
    console.error('Unhandled UI error', error, info?.componentStack);
  }

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
        <ErrorState size={160} />
        <h1 className="font-display text-2xl font-bold">Something went wrong</h1>
        <p className="max-w-md text-sm text-muted">
          An unexpected error stopped this page from loading. Reloading usually fixes it.
        </p>
        <div className="flex gap-2">
          <Button onClick={() => window.location.reload()}>Reload</Button>
          <Button variant="secondary" onClick={() => window.location.assign('/')}>
            Go to dashboard
          </Button>
        </div>
      </div>
    );
  }
}
