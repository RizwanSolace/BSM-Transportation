import { useEffect, useRef, useState } from 'react';
import { MapPin, Pause, Play } from 'lucide-react';

export default function BannerFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [playing, setPlaying] = useState(false);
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
    <img src="/freight.jpg" alt="" fetchPriority="high"/>
    <video ref={videoRef} src={enabled || started ? '/freight-loop.mp4' : undefined}
      loop muted playsInline preload="none" aria-hidden="true"
      className={started && !failed ? 'has-frame' : ''}
      onPlaying={() => { setPlaying(true); setStarted(true); }}
      onPause={() => setPlaying(false)} onError={() => setFailed(true)}/>
    {!failed && <button type="button" className="film-control" onClick={() => setEnabled(!playing)}
      aria-label={playing ? 'Pause background video' : 'Play background video'}>
      {playing ? <Pause size={15}/> : <Play size={15}/>}
    </button>}
    <figcaption><div><small>Freight &amp; courier</small><strong><MapPin size={17}/> Milwaukee, WI</strong></div><span className="barcode" aria-hidden="true"/></figcaption>
  </figure>;
}
