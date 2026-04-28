import { useEffect, useState } from 'react';

export function useScrollNav() {
  const [slim, setSlim] = useState(false);

  useEffect(() => {
    const handler = () => setSlim(window.scrollY > 60);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return slim;
}
