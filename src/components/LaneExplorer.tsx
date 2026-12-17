import { useState } from 'react';
import { ArrowRight, MapPin, Route } from 'lucide-react';

const lanes = [
  {city:'Madison', state:'Wisconsin', miles:80},
  {city:'Chicago', state:'Illinois', miles:92},
  {city:'Green Bay', state:'Wisconsin', miles:118},
  {city:'Indianapolis', state:'Indiana', miles:290},
  {city:'Minneapolis', state:'Minnesota', miles:340},
];

export default function LaneExplorer() {
  const [index, setIndex] = useState(0);
  const lane = lanes[index];
  return <section className="network">
    <div className="shell network-layout">
      <div><div className="eyebrow"><Route size={17}/> Regional network</div>
        <h2>From here to there<span>.</span></h2>
        <p>Select a destination to explore our regular lanes from Milwaukee. Exact mileage and pickup windows depend on the addresses you provide.</p>
        <div className="city-options" role="group" aria-label="Choose a destination">
          {lanes.map((item,i)=><button key={item.city} aria-pressed={i===index} onClick={()=>setIndex(i)}>{item.city}</button>)}
        </div>
      </div>
      <div className="lane-ticket" aria-live="polite">
        <div className="ticket-title"><MapPin size={18}/> Lane overview</div>
        <div className="ticket-route"><strong>Milwaukee</strong><ArrowRight/><strong key={lane.city}>{lane.city}</strong></div>
        <div key={index} className="lane-track" aria-hidden="true"><i/></div>
        <dl><div><dt>Destination state</dt><dd>{lane.state}</dd></div><div><dt>Approx. distance</dt><dd>{lane.miles} miles</dd></div></dl>
      </div>
    </div>
  </section>;
}
