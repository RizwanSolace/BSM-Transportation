export type Standard = { title: string; copy: string };

const STANDARDS: Standard[] = [
  {
    title: 'Fast turnaround',
    copy: 'Quotes back the same business day, and most metro pickups go out within 24 hours of booking.',
  },
  {
    title: 'On the road since 2020',
    copy: 'Our crews handle residential stairs, receiving windows and busy loading docks throughout Wisconsin.',
  },
  {
    title: 'One point of contact',
    copy: 'One dispatcher who knows your shipment, from first call to signed delivery receipt.',
  },
  {
    title: 'Confirmed delivery windows',
    copy: 'We commit to delivery windows and keep them. Your freight is handled like it is ours.',
  },
];

export default function Ledger({ heading = 'Why shippers stay' }: { heading?: string }) {
  return (
    <section aria-label={heading} className="mx-auto max-w-6xl px-4 py-16">
      <h2 className="mb-8 text-4xl font-black md:text-5xl">{heading}</h2>
      <div className="grid grid-cols-1 border-2 border-ink md:grid-cols-2 md:grid-rows-2">
        {STANDARDS.map((s, i) => (
          <div
            key={s.title}
            className={`bg-surface p-6 md:p-8 ${
              i % 2 === 0 ? 'md:border-r-2' : ''
            } ${i < 2 ? 'border-b-2 border-ink md:border-b-2' : ''} ${
              i === 1 ? 'border-b-0' : ''
            } ${i === 2 ? 'md:border-b-0' : ''}`}
          >
            <p className="mono-label text-teal-brand">{String(i + 1).padStart(2, '0')}</p>
            <h3 className="mt-2 text-2xl font-extrabold md:text-3xl">{s.title}</h3>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">{s.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
