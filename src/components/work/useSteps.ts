import { useEffect, useRef, useState } from 'react';

/** Counts 0..total while its element is on screen, pausing `gap` ms between steps. Reduced motion: straight to the end. */
export function useSteps<T extends HTMLElement>(total: number, gap = 700) {
  const ref = useRef<T>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    if (!seen || step >= total) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = window.setTimeout(() => setStep(still ? total : step + 1), still ? 0 : gap);
    return () => clearTimeout(t);
  }, [seen, step, total, gap]);

  return { ref, step, replay: () => setStep(0) };
}
