import { BarChart3, MessageSquareText, Timer } from 'lucide-react';
import Logo from '../Logo';
import AuthPreview from './AuthPreview';

const FEATURES = [
  { icon: MessageSquareText, text: '48 real interview questions with model answers and instant feedback' },
  { icon: Timer, text: 'Timed mock interviews that end with a score and full review' },
  { icon: BarChart3, text: 'Progress tracking that shows your weak topics and daily streak' },
];

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <main className="flex items-center justify-center px-4 py-10 sm:px-8">
        <div className="w-full max-w-sm rounded-card border border-border bg-surface/80 p-6 shadow-soft backdrop-blur sm:p-8">
          <div className="mb-8">
            <Logo />
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight">{title}</h1>
          {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
          <div className="mt-6">{children}</div>
          {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
        </div>
      </main>
      <aside
        className="relative hidden flex-col justify-center gap-10 overflow-hidden p-12 text-white lg:flex"
        style={{
          background: 'linear-gradient(135deg, #1A37B0 0%, #2446D8 50%, #4F7DFF 100%)',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
            maskImage: 'radial-gradient(ellipse at 60% 40%, black 30%, transparent 75%)',
            WebkitMaskImage:
              'radial-gradient(ellipse at 60% 40%, black 30%, transparent 75%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-fuchsia-400/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sky-300/25 blur-3xl"
        />
        <div className="relative">
          <Logo light />
        </div>
        <h2 className="relative max-w-md font-display text-4xl font-bold leading-tight">
          Practice smarter. Walk into the interview ready.
        </h2>
        <div className="relative">
          <AuthPreview />
        </div>
        <ul className="relative space-y-3">
          {FEATURES.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-sm text-white/95">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20">
                <Icon className="h-4 w-4" aria-hidden="true" />
              </span>
              {text}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
