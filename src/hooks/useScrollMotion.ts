import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const targets = [
  '.section-head', '.service-card', '.network-layout > div', '.prepare-grid > div',
  '.closing', '.finder', '.catalog section', '.handoffs li', '.quote-guide',
].join(', ');

export function useScrollMotion() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll<HTMLElement>(targets);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('motion-enter');
        observer.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -3% 0px' });
    elements.forEach(element => observer.observe(element));
    return () => {
      observer.disconnect();
      elements.forEach(element => element.classList.remove('motion-enter'));
    };
  }, [pathname]);
}
