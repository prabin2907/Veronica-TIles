import { useEffect } from 'react';

export function useReveal(dep) {
  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('up'), i * 75);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });

    const els = document.querySelectorAll('.rv:not(.up), .rvl:not(.up), .rvr:not(.up)');
    els.forEach(el => obs.observe(el));

    return () => obs.disconnect();
  }, [dep]);
}
