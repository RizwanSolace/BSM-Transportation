import ShippingProjects from '@/components/ShippingProjects';
import BannerFilm from '@/components/BannerFilm';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, ClipboardList, PackageCheck, Snowflake, Route, Truck } from 'lucide-react';
import Waybill from '@/components/Waybill';
import { SERVICES } from '@/data/services';

const prep = [
  ['What should I measure?', 'For each piece, record the length, width, height and packed weight. Include the pallet or crate in your measurements.'],
  ['What if there is no loading dock?', 'Tell dispatch whether a liftgate, stair carry or inside delivery is needed at either end. Include door widths for large appliances and furniture.'],
  ['Can I plan several deliveries at once?', 'Yes. List each stop, its receiving hours and the pieces going there. Dispatch can plan a multi-stop run from one manifest.'],
];

const deliveryServices = [
  { code: 'LTL', title: 'Palletized freight', photo: '/pallet.webp', icon: Boxes, description: 'Ship crated goods and pallets across the U.S. without booking a full trailer.' },
  { code: 'APP', title: 'Home delivery', photo: '/appliances.webp', icon: PackageCheck, description: 'Appliances carried inside and installed, with a delivery window confirmed by phone.' },
  { code: 'ODD', title: 'On-demand courier', photo: '/courier.webp', icon: Truck, description: 'Point-to-point delivery for time-sensitive shipments.' },
];

export default function Home() {
  const navigate = useNavigate();
  return <main>
    <section className="hero film-hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="status-dot" /> Nationwide freight and delivery</div>
        <h1><b className="title-mask"><b>Freight moves.</b></b>{' '}<b className="title-mask"><em>Deadlines met.</em></b></h1>
        <p>Move pallets, full truckloads or temperature-sensitive freight with one dependable transportation partner. Our nationwide dispatch team keeps every shipment on schedule.</p>
        <div className="actions"><Link className="primary-btn" to="/quote">Get a freight quote <ArrowUpRight size={18}/></Link><a className="text-btn" href="#services">Explore services <ArrowDownRight size={16}/></a></div>
      </div>
      <BannerFilm/>
      <form className="hero-lane-quote" aria-label="Quick quote route" onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        navigate('/quote', { state: { draft: {
          pickupZip: String(data.get('from') || ''),
          deliveryZip: String(data.get('to') || ''),
          service: String(data.get('service') || ''),
          weight: '',
          pieces: '',
        } } });
      }}>
        <span className="mono-label">Start a quote</span>
        <div className="hero-lane-details">
          <label>Service<select name="service" defaultValue=""><option value="">Choose service</option>{SERVICES.map(service => <option key={service.code} value={`${service.code} — ${service.name}`}>{service.name}</option>)}</select></label>
        </div>
        <div className="hero-lane-fields">
          <label>From<input name="from" aria-label="From ZIP code" inputMode="numeric" autoComplete="postal-code" placeholder="Pickup ZIP" maxLength={10} required /></label>
          <span className="hero-lane-arrow" aria-hidden="true">→</span>
          <label>To<input name="to" aria-label="To ZIP code" inputMode="numeric" placeholder="Delivery ZIP" maxLength={10} required /></label>
          <button type="submit">Get quote <ArrowUpRight size={16}/></button>
        </div>
      </form>
    <section className="lane-band" aria-label="U.S. service coverage"><div className="shell lane-inner">
      <strong><Route size={18}/> Nationwide coverage</strong>
      <span className="text-sm font-semibold">Pickup and delivery across all 50 U.S. states.</span>
    </div></section>
    </section>
    <section className="shell services-overview" id="services">
      <div className="section-head"><h2>Featured services<span>.</span></h2><Link className="text-btn" to="/services">View all services <ArrowUpRight size={16}/></Link></div>
      <div className="service-cards featured-freight">
        {SERVICES.filter(service => service.code === 'REEFER' || service.code === 'FTL').map(service => {
          const refrigerated = service.code === 'REEFER';
          const Icon = refrigerated ? Snowflake : Truck;
          return (
            <Link key={service.code} className="service-card photo-card" to="/quote"
              state={{ draft: { service: `${service.code} — ${service.name}` } }}>
              <div className="card-photo"><img
                src={refrigerated ? '/distribution-docks.webp' : '/freight-cartons.webp'}
                alt="" loading="lazy" decoding="async"
              /></div>
              <div className="card-tools"><Icon size={29} strokeWidth={1.6} aria-hidden="true"/></div>
              <h3>{service.name}</h3>
              <p>{refrigerated
                ? 'Tell us what you are shipping and the temperature it needs from pickup to delivery.'
                : 'Book dedicated trailer space for your shipment, from the first pallet to the last.'}</p>
              <span className="mt-4 inline-flex items-center gap-2 font-semibold">
                {refrigerated ? 'Get a reefer rate' : 'Get a truckload rate'} <ArrowUpRight size={17} aria-hidden="true"/>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="service-cards mt-4">
        {deliveryServices.map(({ code, title, photo, icon: Icon, description }) => (
          <Link key={code} className="service-card photo-card" to={'/services#' + code.toLowerCase()}>
            <div className="card-photo"><img src={photo} alt="" loading="lazy" decoding="async"/></div>
            <div className="card-tools"><Icon size={29} strokeWidth={1.6} aria-hidden="true"/><small>{code}</small></div>
            <h3>{title}</h3>
            <p>{description}</p>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold">
              Service details <ArrowUpRight size={17} aria-hidden="true"/>
            </span>
          </Link>
        ))}
      </div>
    </section>
    <section className="network coverage-band" aria-labelledby="coverage-title">
      <div className="shell coverage-content">
        <div>
          <h2 id="coverage-title">Nationwide delivery<span>.</span></h2>
          <p>We serve all 50 states. Get pricing for your shipment using your pickup and delivery ZIP codes.</p>
        </div>
        <Link className="primary-btn" to="/quote">Request a rate <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
    </section>
    <section className="prepare"><div className="shell prepare-grid"><div><div className="eyebrow"><ClipboardList size={16}/> Shipper’s guide</div><h2>Before pickup<span>.</span></h2><p>A few details help dispatch match your load to the right truck and crew.</p>
      <div className="faqs">{prep.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}</div></div>
      <div><Waybill stamped={false} onSubmit={draft=>navigate('/quote',{state:{draft}})}/></div>
    </div></section>
    <ShippingProjects/>
    <section className="shell closing"><div><div className="eyebrow"><span className="slash"/> Lirio Transportation</div><h2>Meet your carrier<span>.</span></h2></div><Link className="text-btn" to="/about">About the team <ArrowRight size={17}/></Link></section>
  </main>;
}


