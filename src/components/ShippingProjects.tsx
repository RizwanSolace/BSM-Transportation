import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

const projects = [
  {
    title: 'One pickup, several stores',
    image: '/freight.jpg',
    alt: 'Freight trucks lined up on a highway at sunset',
    description: 'When a single warehouse supplies several locations, the receiving hours at each store shape the route. A stop-by-stop manifest gives dispatch the details to plan the run.',
    detail: 'List each address, its receiving contact and the cartons or pallets that belong at that stop.',
    service: 'Explore distribution services',
    href: '/services#nds',
  },
  {
    title: 'An office ready for move-in',
    image: '/office-install.webp',
    alt: 'Assembled desks and chairs arranged beside office windows',
    description: 'Getting flat-packed desks into a building is only the first step. Room assignments, elevator access and an assembly plan help the crew put each piece where it belongs.',
    detail: 'Label cartons by room and share a floor plan showing where the finished furniture should go.',
    service: 'Explore furniture assembly',
    href: '/services#fas',
  },
];

const receivingTasks = [
  'Confirm who can receive and sign for the shipment.',
  'Share the entrance, dock or elevator instructions with the driver.',
  'Count the pieces and check their visible condition at handoff.',
  'Note any discrepancies on the receipt and keep a copy.',
];

export default function ShippingProjects() {
  const [checked, setChecked] = useState<string[]>([]);
  return <>
    <section className="shell project-stories" aria-labelledby="projects-title">
      <div className="eyebrow"><span className="slash"/> Business deliveries</div>
      <h2 id="projects-title">Plan a larger move<span>.</span></h2>
      <div className="project-pair">{projects.map(project => <article key={project.href}>
        <img className="project-story-image" src={project.image} alt={project.alt} loading="lazy" decoding="async"/>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <p className="project-tip"><strong>What to send dispatch</strong>{project.detail}</p>
        <Link className="text-btn" to={project.href}>{project.service}<ArrowUpRight size={16}/></Link>
      </article>)}</div>
    </section>
    <section className="receipt-guide" aria-labelledby="receipt-title"><div className="shell receipt-grid">
      <div><div className="eyebrow"><span className="slash"/> Receiving checklist</div>
        <h2 id="receipt-title">At the delivery door<span>.</span></h2>
        <p>Use this checklist with the person meeting the driver, from arranging access to signing the delivery receipt.</p>
      </div>
      <fieldset><legend className="sr-only">Delivery preparation tasks</legend>
        {receivingTasks.map(task => <label key={task}>
          <input type="checkbox" checked={checked.includes(task)} onChange={event => {
            const selected = event.target.checked;
            setChecked(current => selected ? [...current, task] : current.filter(item => item !== task));
          }}/>
          <span className="task-box" aria-hidden="true"><Check size={14}/></span>{task}
        </label>)}
        <output aria-live="polite">{checked.length} of {receivingTasks.length} complete</output>
      </fieldset>
    </div></section>
  </>;
}
