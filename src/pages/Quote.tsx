import { ClipboardCheck } from 'lucide-react';
import { shippingGuide, type ServiceCode } from '@/data/shippingGuide';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import type { WaybillDraft } from '@/components/Waybill';
import { SERVICES } from '@/data/services';

const SERVICE_OPTIONS = ['', ...SERVICES.map((s) => `${s.code} — ${s.name}`)];

type QuoteForm = WaybillDraft & {
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const EMPTY: QuoteForm = {
  name: '', email: '', phone: '',
  pickupZip: '', deliveryZip: '', service: '', weight: '', pieces: '', notes: '',
};

function makeReference() {
  return `LIRIO-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function Quote() {
  const location = useLocation();
  const draft = (location.state as { draft?: Partial<WaybillDraft> } | null)?.draft;

  const [form, setForm] = useState<QuoteForm>({ ...EMPTY, ...draft });
  const [reference, setReference] = useState<string | null>(null);

  const set = (key: keyof QuoteForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setReference(makeReference());
  };

  const serviceGuide = shippingGuide[form.service.split(' ')[0] as ServiceCode];
  const inputCls = 'field-line text-sm';

  return (
    <main className="mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-12 md:grid-cols-[2fr_1fr] md:pt-16">
      <section>
        <p className="mono-label text-teal-brand">Get a quote</p>
        <h1 className="mt-2 text-5xl font-black md:text-6xl">Prepare a quote</h1>
        <p className="mt-3 max-w-xl leading-relaxed text-muted">
          Request pickup and delivery in any of the 50 U.S. states, including Alaska and Hawaii. Enter both ZIP codes and your shipment details to prepare a printable rate request.
        </p>

        {reference ? (
          <div className="mt-8" role="status">
            <div className="paper bg-surface">
              <div className="flex items-center justify-between bg-deep px-4 py-2.5">
                <span className="font-display text-xl font-extrabold tracking-widest text-surface">
                  SHIPMENT SUMMARY
                </span>
                <span className="mono-label text-signal">LIRIO-MKE</span>
              </div>
              <div className="px-4 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="mono-label text-muted">Reference</span>
                  <span className="font-mono text-2xl text-teal-brand">{reference}</span>
                </div>
                <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                  <div><dt className="mono-label text-muted">Shipper</dt><dd className="font-mono">{form.name || '—'}</dd></div>
                  <div><dt className="mono-label text-muted">Contact</dt><dd className="font-mono">{form.phone || '—'}</dd></div>
                  <div><dt className="mono-label text-muted">Email</dt><dd className="break-all">{form.email}</dd></div>
                  <div><dt className="mono-label text-muted">Pickup ZIP</dt><dd className="font-mono">{form.pickupZip || '—'}</dd></div>
                  <div><dt className="mono-label text-muted">Delivery ZIP</dt><dd className="font-mono">{form.deliveryZip || '—'}</dd></div>
                  <div><dt className="mono-label text-muted">Service</dt><dd className="font-mono">{form.service || '—'}</dd></div>
                  <div><dt className="mono-label text-muted">Weight / pieces</dt><dd className="font-mono">{form.weight || '—'} lbs / {form.pieces || '—'}</dd></div>
                {form.notes && <div className="col-span-2"><dt className="mono-label text-muted">Notes</dt><dd className="whitespace-pre-wrap break-words">{form.notes}</dd></div>}
                </dl>
                <div className="mt-5 border-t-2 border-dashed border-ink pt-4">
                  <p className="text-sm">Your shipment summary is ready. Call dispatch to confirm pricing and availability.</p>
                  <a className="primary-btn my-3" href="tel:+14149288787">Call dispatch at 414-928-8787</a>
                  <p className="text-sm text-muted">
                  <button type="button" className="font-semibold text-teal-brand underline" onClick={() => window.print()}>Print or save PDF</button>{' · '}
                  <button
                    onClick={() => setReference(null)}
                    className="font-semibold text-teal-brand underline underline-offset-2"
                  >
                    Edit the request
                  </button>
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="paper mt-8 bg-surface" noValidate={false}>
            <div className="flex items-center justify-between bg-deep px-4 py-2.5">
              <span className="font-display text-xl font-extrabold tracking-widest text-surface">
                SHIPMENT DETAILS
              </span>
              <span className="mono-label text-signal">LIRIO-MKE / NEW</span>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-5 px-4 pb-6 pt-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="q-name" className="mono-label text-muted">Full name *</label>
                <input id="q-name" required value={form.name} onChange={set('name')}
                  autoComplete="name" className={inputCls} placeholder="Jane Kowalski" />
              </div>
              <div>
                <label htmlFor="q-email" className="mono-label text-muted">Email *</label>
                <input id="q-email" type="email" required value={form.email} onChange={set('email')}
                  autoComplete="email" className={inputCls} placeholder="jane@example.com" />
              </div>
              <div>
                <label htmlFor="q-phone" className="mono-label text-muted">Phone *</label>
                <input id="q-phone" type="tel" required value={form.phone} onChange={set('phone')}
                  autoComplete="tel" className={inputCls} placeholder="(414) 555-0114" />
              </div>
              <div>
                <label htmlFor="q-pickup" className="mono-label text-muted">Pickup ZIP *</label>
                <input id="q-pickup" required inputMode="numeric" value={form.pickupZip}
                  onChange={set('pickupZip')} className={`${inputCls} font-mono`} maxLength={10} placeholder="53203" />
              </div>
              <div>
                <label htmlFor="q-delivery" className="mono-label text-muted">Delivery ZIP *</label>
                <input id="q-delivery" required inputMode="numeric" value={form.deliveryZip}
                  onChange={set('deliveryZip')} className={`${inputCls} font-mono`} maxLength={10} placeholder="96813" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="q-service" className="mono-label text-muted">Service *</label>
                <select id="q-service" required value={form.service} onChange={set('service')} className={inputCls}>
                  {SERVICE_OPTIONS.map((s) => (
                    <option key={s} value={s} disabled={s === ''}>{s === '' ? 'Select service' : s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="q-weight" className="mono-label text-muted">Total weight (lbs)</label>
                <input id="q-weight" inputMode="numeric" value={form.weight} onChange={set('weight')}
                  className={`${inputCls} font-mono`} maxLength={7} placeholder="150" />
              </div>
              <div>
                <label htmlFor="q-pieces" className="mono-label text-muted">Pieces</label>
                <input id="q-pieces" inputMode="numeric" value={form.pieces} onChange={set('pieces')}
                  className={`${inputCls} font-mono`} maxLength={4} placeholder="2" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="q-notes" className="mono-label text-muted">Notes</label>
                <textarea id="q-notes" rows={3} value={form.notes} onChange={set('notes')}
                  className={`${inputCls} resize-y`}
                  placeholder="Stairs at pickup, dock hours, liftgate needed, preferred window..." />
              </div>

              <div className="sm:col-span-2 pt-1">
                <button
                  type="submit"
                  className="mono-label w-full border-2 border-ink bg-signal px-4 py-3.5 text-ink hover:translate-x-0.5 hover:translate-y-0.5"
                  style={{ boxShadow: '4px 4px 0 var(--c-paper-shadow)' }}
                >
                  Review rate request
                </button>
              </div>
            </div>
          </form>
        )}
      </section>

      {/* Dispatch desk */}
      <aside className="md:pt-14" aria-label="Dispatch and preparation guidance">
        <div className="quote-guide"><img className="quote-photo" src="/packing.webp" alt="Hands sealing a shipping carton with packing tape" loading="lazy" decoding="async"/><div className="eyebrow"><ClipboardCheck size={17}/> Preparation notes</div><h2>Your shipping brief</h2>
          <p aria-live="polite" key={form.service}>{serviceGuide?.prepare || 'Choose a service to see what dispatch needs for this shipment. Start with a piece count, packed weight and the two ZIP codes.'}</p>
          <details><summary>What does the rate depend on?</summary><p>Distance, freight size, weight and handling all affect the rate. Mention extra stops, inside placement or time restrictions when preparing your request.</p></details>
          <details><summary>How do I share this request?</summary><p>Review the completed form, then print the summary or save it as a PDF. Share that copy with your dispatch contact to confirm pricing and availability.</p></details>
        </div><div className="border-2 border-ink bg-surface">
          <div className="bg-deep px-4 py-2.5">
            <span className="mono-label text-signal">Dispatch desk</span>
          </div>
          <dl className="space-y-5 px-4 py-5 text-sm">
            <div><dt className="mono-label text-muted">Dispatcher</dt><dd><a href="tel:+14149288787" aria-label="Call dispatcher at 414-928-8787" className="inline-block py-1 font-semibold underline underline-offset-2">414-928-8787</a></dd></div>
            <div><dt className="mono-label text-muted">Dispatch hours</dt><dd>Monday–Friday, 7 am–5 pm CT</dd></div>
            <div><dt className="mono-label text-muted">Access details</dt><dd>Include dock hours, stairs and liftgate needs at both addresses.</dd></div>
          </dl>
        </div>
        <p className="mono-label mt-4 text-muted">Same-day rate replies, business days only</p>
      </aside>
    </main>
  );
}
