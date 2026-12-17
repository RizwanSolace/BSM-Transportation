import { servicePhotos } from '@/data/servicePhotos';
import ServiceFinder from '@/components/ServiceFinder';
import { shippingGuide, type ServiceCode } from '@/data/shippingGuide';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { SERVICES } from '@/data/services';

export default function Services() {
  return <main className="shell">
    <section className="inner-intro"><div className="eyebrow"><span className="slash"/> Service catalogue</div><h1>Five ways we move it<span>.</span></h1><p>Choose a service by what you’re shipping, where it’s headed and what the crew needs to do when it arrives.</p>
      <nav className="catalog-nav" aria-label="Jump to a service">{SERVICES.map(s=><a key={s.code} href={'#'+s.code.toLowerCase()}>{s.code}</a>)}</nav>
    </section>
    <ServiceFinder/>
    <div className="catalog">{SERVICES.map(s=><section key={s.code} id={s.code.toLowerCase()}><figure className="catalog-photo"><img {...servicePhotos[s.code as ServiceCode]} loading="lazy" decoding="async"/><figcaption className="eyebrow">{s.code}</figcaption></figure><div><h2>{s.name}</h2><p>{s.description}</p><details className="handling-tip"><summary>What to have ready</summary><p>{shippingGuide[s.code as ServiceCode].prepare}</p></details></div><div><ul>{s.bullets.map(b=><li key={b}><Check size={16}/>{b}</li>)}</ul><Link className="text-btn" to="/quote" state={{draft:{service:s.code+' — '+s.name}}}>Quote this service <ArrowUpRight size={16}/></Link></div></section>)}</div>
  </main>;
}
