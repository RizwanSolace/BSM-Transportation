import { useState } from 'react';
import { ArrowDownRight, SlidersHorizontal } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { shippingGuide, type ServiceCode } from '@/data/shippingGuide';

export default function ServiceFinder() {
  const [code, setCode] = useState<ServiceCode>('LTL');
  const guide = shippingGuide[code];
  const service = SERVICES.find(item => item.code === code)!;
  return <section className="finder">
    <div><div className="eyebrow"><SlidersHorizontal size={17}/> Service finder</div>
      <h2>What’s moving?</h2>
      <label htmlFor="shipment-goal">Choose the job closest to yours</label>
      <select id="shipment-goal" value={code} onChange={e=>setCode(e.target.value as ServiceCode)}>
        {Object.entries(shippingGuide).map(([value,item])=><option key={value} value={value}>{item.need}</option>)}
      </select>
    </div>
    <div aria-live="polite"><article key={code} className="finder-result"><div className="eyebrow">{code} / Suggested service</div>
      <h3>{service.name}</h3><p>{guide.example}</p><a className="text-btn" href={'#'+code.toLowerCase()}>See handling details <ArrowDownRight size={16}/></a>
    </article></div>
  </section>;
}
