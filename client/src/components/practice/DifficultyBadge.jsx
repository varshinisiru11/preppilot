import { DIFFICULTY_STYLES } from '../../utils/constants';

export default function DifficultyBadge({ level }) {
  const style = DIFFICULTY_STYLES[level] || DIFFICULTY_STYLES.medium;
  return (
    <span
      className="rounded-full px-2 py-0.5 text-xs font-medium capitalize"
      style={{ color: style.text, background: style.bg }}
    >
      {level}
    </span>
  );
}
