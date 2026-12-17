import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import Logo from './Logo';

const links = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About']];
export default function Header({dark,onToggleTheme}:{dark:boolean;onToggleTheme:()=>void}) {
  const [open,setOpen] = useState(false);
  return <header className="site-header"><div className="shell header-inner">
    <Link to="/" onClick={()=>setOpen(false)} aria-label="BSM Transportation home"><Logo/></Link>
    <nav className="desktop-nav" aria-label="Primary">{links.map(([url,name])=><NavLink key={url} to={url} end>{name}</NavLink>)}</nav>
    <div className="header-actions"><button className="theme-btn" onClick={onToggleTheme} aria-label={dark?'Use light theme':'Use dark theme'}>{dark?<Sun size={17}/>:<Moon size={17}/>}</button>
      <Link className="primary-btn" to="/quote" onClick={()=>setOpen(false)}>Get a quote <ArrowUpRight size={15}/></Link>
      <button className="menu-btn" aria-expanded={open} aria-label={open?'Close menu':'Open menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </div></div>
    {open && <nav className="mobile-nav" aria-label="Mobile">{links.map(([url,name])=><NavLink end key={url} to={url} onClick={()=>setOpen(false)}>{name}</NavLink>)}</nav>}
  </header>;
}
