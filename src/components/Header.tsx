import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import Logo from './Logo';

const links = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About']];
export default function Header({dark,onToggleTheme}:{dark:boolean;onToggleTheme:()=>void}) {
  const [open,setOpen] = useState(false);
  const home = useLocation().pathname === '/';
  const [overFilm, setOverFilm] = useState(true);
  useEffect(() => {
    const hero = document.querySelector('.film-hero');
    if (!home || !hero) return;
    const measure = () => setOverFilm(hero.getBoundingClientRect().bottom >= (window.innerWidth <= 700 ? 67 : 83));
    measure();
    window.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      window.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [home]);
  const overlay = home && overFilm;
  return <header className={`site-header${home ? ' home-header' : ''}${overlay ? ' over-film' : ''}`}><div className="shell header-inner">
    <Link to="/" onClick={()=>setOpen(false)} aria-label="Lirio Transportation home"><Logo/></Link>
    <nav className="desktop-nav" aria-label="Primary">{links.map(([url,name])=><NavLink key={url} to={url} end>{name}</NavLink>)}</nav>
    <div className="header-actions">
      <a className="dispatch-shortcut" href="tel:+14149288787" aria-label="Call dispatcher at 414-928-8787" title="Call dispatcher at 414-928-8787">
        <Phone size={17} aria-hidden="true"/><span>414-928-8787</span>
      </a>
      <button className="theme-btn" onClick={onToggleTheme} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
      <Link className="primary-btn" to="/quote" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={15}/></Link>
      <button className="menu-btn" aria-controls={open ? 'mobile-navigation' : undefined} aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div></div>
    {open && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile">{links.map(([url,name])=><NavLink end key={url} to={url} onClick={()=>setOpen(false)}>{name}</NavLink>)}<NavLink className="mobile-quote" to="/quote" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={15}/></NavLink></nav>}
  </header>;
}


