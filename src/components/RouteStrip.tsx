export type RouteStop = { name: string; miles: string };

const STOPS: RouteStop[] = [
  { name: 'Milwaukee', miles: 'Origin' },
  { name: 'Madison', miles: '~80 mi' },
  { name: 'Chicago', miles: '~92 mi' },
  { name: 'Green Bay', miles: '~118 mi' },
  { name: 'Indianapolis', miles: '~290 mi' },
  { name: 'Minneapolis', miles: '~340 mi' },
];

export default function RouteStrip() {
  return (
    <section className="bg-deep" aria-label="Lane map">
      <div className="mx-auto max-w-6xl overflow-x-auto px-4 py-10">
        <p className="mono-label text-signal mb-8">Regular lanes from Milwaukee</p>
        <ol className="relative flex min-w-[640px] items-start justify-between">
          <div className="route-dash absolute left-0 right-0 top-[7px]" aria-hidden="true" />
          {STOPS.map((stop, i) => (
            <li key={stop.name} className="relative flex flex-col items-center gap-2 text-center">
              <span
                className={`h-4 w-4 rounded-full border-2 border-signal ${
                  i === 0 ? 'bg-signal' : 'bg-deep'
                }`}
                aria-hidden="true"
              />
              <span className="font-display text-lg font-extrabold uppercase leading-tight text-surface">
                {stop.name}
              </span>
              <span className="mono-label text-ice/60">{stop.miles}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
