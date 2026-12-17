import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Ledger from '@/components/Ledger';

export default function About() {
  return <main>
    <section className="shell inner-intro about-intro">
      <div><div className="eyebrow"><span className="slash"/> About Lirio</div>
      <h1>Milwaukee roots<span>.</span></h1>
      <p>Lirio started in Milwaukee in 2020 with one truck and one dispatcher. Today our lanes reach across six states, carrying everything from a single refrigerator to a multi-stop load of palletized freight.</p></div><img src="/warehouse.jpg" alt="Pallet racks and packed cartons along a warehouse aisle"/>
    </section>
    <section className="handoffs"><div className="shell"><div className="eyebrow"><span className="slash"/> How we work</div><h2>Pickup to handoff<span>.</span></h2>
      <div className="handoff-story"><img src="/handoff.webp" loading="lazy" decoding="async" alt="Delivery worker moving stacked cartons on a trolley outside a building"/><ol>{[
        ['Plan the load', 'Dispatch reviews what is moving, who can release it and where it needs to land. Dock access, stairs and receiving hours shape the plan.'],
        ['Confirm the pickup', 'You and the crew agree on a pickup window and a contact at each address. Have each piece packed, labeled and accessible when the driver arrives.'],
        ['Close the delivery', 'The receiving contact checks the piece count and condition at handoff. For a multi-stop run, delivery confirmations keep each destination accounted for.'],
      ].map(([title,copy],i)=><li key={title}><span className="step-number">0{i+1}</span><h3>{title}</h3><p>{copy}</p></li>)}</ol></div>
    </div></section>
    <Ledger heading="What you can count on"/>
    <section className="shell closing"><div><div className="eyebrow"><span className="slash"/> From our terminal</div><h2>Find your service<span>.</span></h2></div><Link className="primary-btn" to="/services">Explore services <ArrowUpRight size={16}/></Link></section>
  </main>;
}
