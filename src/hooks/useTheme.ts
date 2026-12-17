import { useEffect, useState } from 'react';

export function useTheme() {
  const [dark, setDark] = useState(() => window.localStorage.getItem('bsm-theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    window.localStorage.setItem('bsm-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return { dark, toggle: () => setDark((d) => !d) };
}
