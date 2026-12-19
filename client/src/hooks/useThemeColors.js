import { useEffect, useState } from 'react';

const read = () => {
  const style = getComputedStyle(document.documentElement);
  const get = (name, fallback) => style.getPropertyValue(name).trim() || fallback;
  return {
    primary: get('--primary', '#2446d8'),
    accent: get('--accent', '#ff7a3d'),
    muted: get('--muted', '#64748b'),
    border: get('--border', '#dbe4f0'),
    surface: get('--surface', '#ffffff'),
    text: get('--text', '#10213a'),
    good: get('--success', '#059669'),
    warn: get('--warning', '#d97706'),
    bad: get('--danger', '#e11d48'),
  };
};

/** Resolved CSS variable values for charts. Updates when the `dark` class toggles. */
export function useThemeColors() {
  const [colors, setColors] = useState(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setColors(read()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
    return () => observer.disconnect();
  }, []);
  return colors;
}
