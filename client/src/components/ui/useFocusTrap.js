import { useEffect, useRef } from 'react';

const SELECTOR =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export function useFocusTrap(active, { restore = true } = {}) {
  const ref = useRef(null);
  useEffect(() => {
    if (!active) return undefined;
    const root = ref.current;
    if (!root) return undefined;
    const previous = document.activeElement;
    const items = () =>
      [...root.querySelectorAll(SELECTOR)].filter(
        (el) => !el.disabled && el.tabIndex !== -1
      );
    items()[0]?.focus();
    const onKey = (event) => {
      if (event.key !== 'Tab') return;
      const list = items();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      if (restore && previous instanceof HTMLElement) previous.focus();
    };
  }, [active, restore]);
  return ref;
}
