import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Crown, Flame, Lock, Mountain, Plane, Rocket, Star, Target, Timer, Trophy, Zap } from 'lucide-react';
import { JourneyHero } from '../components/illustrations/Art';
import PageHeader from '../components/PageHeader';
import Spinner from '../components/ui/Spinner';
import ErrorMessage from '../components/ui/ErrorMessage';
import XpBar from '../components/level/XpBar';
import { useAsync } from '../hooks/useAsync';
import { getProgress } from '../api/prep';
import { usePageTitle } from '../hooks/usePageTitle';

const BADGE_ICONS = { first: Rocket, ten: Zap, fifty: Trophy, streak3: Flame, streak7: Crown, mock: Timer, perfect: Target, summit: Mountain, lvl5: Star };

const STAGES = [
  { icon: Rocket, name: 'Takeoff', hint: 'Answer 3 questions' },
  { icon: Plane, name: 'Cruise', hint: 'Cover half, averaging 50%+' },
  { icon: Mountain, name: 'Summit', hint: 'Cover 80%, averaging 70%+' },
];

function World({ world, index, isCurrent }) {
  const offset = index % 2 === 1 ? 'sm:mt-10' : '';
  return (
    <motion.li
      initial={{ opacity: 0, x: index % 2 === 0 ? -24 : 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ type: 'spring', stiffness: 160, damping: 20 }}
      className={offset}
    >
      <div
        className={`rounded-card border bg-surface p-4 shadow-soft ${isCurrent ? 'node-current border-primary' : 'border-border'} ${world.unlocked ? '' : 'opacity-60'}`}
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display font-bold">{world.category}</h3>
          {!world.unlocked && (
            <span className="inline-flex items-center gap-1 text-xs text-muted">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" /> Level {world.unlockLevel}
            </span>
          )}
        </div>
        <ol className="mt-3 flex gap-2" aria-label={`${world.category} stages`}>
          {STAGES.map(({ icon: Icon, name, hint }, i) => {
            const done = world.stage > i;
            return (
              <li
                key={name}
                title={hint}
                className={`flex flex-1 flex-col items-center gap-1 rounded-control border px-1 py-2 text-xs ${done ? 'border-accent bg-accent/10 text-text' : 'border-border text-muted'}`}
              >
                <Icon className={`h-5 w-5 ${done ? 'text-accent' : ''}`} aria-hidden="true" />
                {name}
                <span className="sr-only">{done ? 'complete' : hint}</span>
              </li>
            );
          })}
        </ol>
        <p className="mt-3 text-xs text-muted">
          {world.practiced} of {world.total} answered, {world.mastery}% average
        </p>
        {world.unlocked && (
          <Link
            to={`/practice?category=${encodeURIComponent(world.category)}`}
            className="mt-3 inline-flex h-9 items-center rounded-control bg-primary px-3 text-sm font-medium text-white hover:brightness-110"
          >
            {world.practiced ? 'Continue' : 'Start topic'}
          </Link>
        )}
      </div>
    </motion.li>
  );
}

export default function Journey() {
  usePageTitle('Journey');
  const { data, loading, error, refetch } = useAsync((signal) => getProgress(signal), []);
  if (loading && !data) return <div className="flex justify-center py-24"><Spinner /></div>;
  if (error && !data) return <ErrorMessage message={error} onRetry={refetch} />;

  const current = data.worlds.findIndex((w) => w.unlocked && w.stage < 3);
  return (
    <>
      <PageHeader title="Your journey" subtitle="Answer questions to earn XP, level up and unlock new topics." />

      <section className="relative overflow-hidden rounded-card border border-border bg-surface p-5 shadow-soft" aria-label="Level">
        <JourneyHero className="pointer-events-none absolute -right-4 bottom-0 hidden w-72 opacity-90 sm:block" />
        <div className="relative flex flex-wrap items-center gap-4 sm:pr-64">
          <motion.span
            initial={{ scale: 0.5, rotate: -12 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 12 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-primary font-display text-2xl font-bold text-white"
          >
            {data.level}
          </motion.span>
          <div className="min-w-[12rem] flex-1">
            <p className="font-display text-xl font-bold">{data.title}</p>
            <p className="mb-2 text-sm text-muted">{data.to - data.xp} XP to level {data.level + 1}</p>
            <XpBar pct={data.pct} label="Progress to next level" />
          </div>
          <p className="inline-flex items-center gap-1.5 text-sm font-semibold">
            <Flame className="h-5 w-5 text-accent" aria-hidden="true" /> {data.streak} day streak
          </p>
        </div>
      </section>

      <h2 className="mb-3 mt-8 font-display text-lg font-bold">Learning path</h2>
      <ol className="relative grid gap-4 sm:grid-cols-2 sm:gap-x-12 before:absolute before:bottom-0 before:left-1/2 before:top-0 before:hidden before:w-px before:bg-border sm:before:block">
        {data.worlds.map((w, i) => (
          <World key={w.category} world={w} index={i} isCurrent={i === current} />
        ))}
      </ol>

      <h2 className="mb-3 mt-8 font-display text-lg font-bold">Badges</h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {data.badges.map((b, i) => (
          <motion.li
            key={b.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            className={`flex items-center gap-3 rounded-card border p-3 ${b.earned ? 'border-accent bg-surface' : 'border-border bg-surface opacity-55'}`}
          >
            {(() => {
              const Icon = BADGE_ICONS[b.id] || Award;
              return (
                <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${b.earned ? 'bg-accent text-white' : 'bg-border text-muted'}`}>
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
              );
            })()}
            <span>
              <span className="block text-sm font-semibold">{b.name}</span>
              <span className="text-xs text-muted">{b.earned ? 'Earned' : b.hint}</span>
            </span>
          </motion.li>
        ))}
      </ul>
    </>
  );
}
