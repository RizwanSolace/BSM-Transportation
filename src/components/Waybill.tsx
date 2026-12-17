import { SERVICES } from '@/data/services';

export type WaybillDraft = {
  pickupZip: string;
  deliveryZip: string;
  service: string;
  weight: string;
  pieces: string;
};

type WaybillProps = {
  initial?: Partial<WaybillDraft>;
  onSubmit: (draft: WaybillDraft) => void;
  stamped?: boolean;
};

const SERVICE_OPTIONS = SERVICES.map(s => s.code + ' — ' + s.name);

export default function Waybill({ initial, onSubmit, stamped = true }: WaybillProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    onSubmit({
      pickupZip: String(data.get('pickupZip') || ''),
      deliveryZip: String(data.get('deliveryZip') || ''),
      service: String(data.get('service') || ''),
      weight: String(data.get('weight') || ''),
      pieces: String(data.get('pieces') || ''),
    });
  };

  return (
    <div className="relative">
      {stamped && (
        <div
          aria-hidden="true"
          className="stamp-in absolute -right-3 -top-9 z-10 -rotate-[8deg] border-[3px] border-signal px-3 py-1.5"
          style={{ background: 'transparent' }}
        >
          <span className="font-display text-lg font-black tracking-widest text-signal md:text-xl">
            READY TO DISPATCH
          </span>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="paper bg-surface"
        aria-label="Quick waybill"
      >
        <div className="flex items-center justify-between bg-deep px-4 py-2.5">
          <span className="font-display text-xl font-extrabold tracking-widest text-surface">
            WAYBILL
          </span>
          <span className="mono-label text-signal">LIRIO-MKE / NEW</span>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-4 px-4 pb-5 pt-4">
          <div>
            <label htmlFor="wb-pickup" className="mono-label text-muted">Pickup ZIP</label>
            <input id="wb-pickup" name="pickupZip" inputMode="numeric" autoComplete="postal-code"
              defaultValue={initial?.pickupZip} placeholder="53203"
              className="field-line font-mono text-sm" maxLength={10} />
          </div>
          <div>
            <label htmlFor="wb-delivery" className="mono-label text-muted">Delivery ZIP</label>
            <input id="wb-delivery" name="deliveryZip" inputMode="numeric" autoComplete="postal-code"
              defaultValue={initial?.deliveryZip} placeholder="60601"
              className="field-line font-mono text-sm" maxLength={10} />
          </div>
          <div className="col-span-2">
            <label htmlFor="wb-service" className="mono-label text-muted">Service</label>
            <select id="wb-service" name="service" defaultValue={initial?.service || ''}
              className="field-line text-sm">
              <option value="" disabled>Select service</option>
              {SERVICE_OPTIONS.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="wb-weight" className="mono-label text-muted">Weight (lbs)</label>
            <input id="wb-weight" name="weight" inputMode="numeric" defaultValue={initial?.weight}
              placeholder="150" className="field-line font-mono text-sm" maxLength={7} />
          </div>
          <div>
            <label htmlFor="wb-pieces" className="mono-label text-muted">Pieces</label>
            <input id="wb-pieces" name="pieces" inputMode="numeric" defaultValue={initial?.pieces}
              placeholder="2" className="field-line font-mono text-sm" maxLength={4} />
          </div>

          <div className="col-span-2 pt-1">
            <button
              type="submit"
              className="mono-label w-full border-2 border-ink bg-signal px-4 py-3 text-ink hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
              style={{ boxShadow: '4px 4px 0 var(--c-paper-shadow)' }}
            >
              Continue to quote
            </button>
          </div>
        </div>

        <div className="perforation" aria-hidden="true" />
      </form>
    </div>
  );
}
