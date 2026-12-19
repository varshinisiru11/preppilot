import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { Sparkles, Zap } from 'lucide-react';

export const PROGRESS_EVENT = 'preppilot:progress';

// Called after an answer is scored: refreshes the XP chip and shows the reward.
export function announceProgress(progress) {
  if (!progress) return;
  window.dispatchEvent(new CustomEvent(PROGRESS_EVENT));
  if (progress.leveledUp) {
    toast.custom(
      () => (
        <motion.div
          initial={{ scale: 0.6, rotate: -4, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 380, damping: 16 }}
          className="flex w-80 items-center gap-3 rounded-card border border-accent bg-surface p-4 shadow-lift"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-white">
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </span>
          <span>
            <span className="block font-display text-lg font-bold">Level {progress.level}</span>
            <span className="text-sm text-muted">You are now a {progress.title}.</span>
          </span>
        </motion.div>
      ),
      { duration: 6000 }
    );
  } else {
    toast(`+${progress.xpEarned} XP`, { icon: <Zap className="h-4 w-4 text-accent" aria-hidden="true" /> });
  }
}
