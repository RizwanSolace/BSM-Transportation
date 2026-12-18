import { useEffect, useRef, useState } from 'react';

export default function BannerFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [failed, setFailed] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setEnabled(!preference.matches);
    preference.addEventListener('change', change);
    return () => preference.removeEventListener('change', change);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !enabled || failed) {
      video?.pause();
      return;
    }
    let visible = true;
    let active = true;
    const update = () => {
      if (!visible || document.hidden) video.pause();
      else video.play().catch((error: DOMException) => {
        if (active && error.name === 'NotAllowedError') setEnabled(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', update);
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      video.pause();
    };
  }, [enabled, failed]);

  return <figure className="hero-photo banner-film">
    <img src="/hero-bridge.jpeg" alt="" fetchPriority="high"/>
    <video ref={videoRef} src={enabled || started ? '/freight-loop.mp4' : undefined}
      loop muted playsInline preload="none" aria-hidden="true"
      className={started && !failed ? 'has-frame' : ''}
      onPlaying={() => setStarted(true)} onError={() => setFailed(true)}/>
  </figure>;
}
