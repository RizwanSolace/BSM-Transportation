export type ServiceEntry = {
  code: string;
  name: string;
  description: string;
  bullets: string[];
};

type RateRowProps = { service: ServiceEntry; index: number; detailHref?: string };

export default function RateRow({ service, index, detailHref }: RateRowProps) {
  return (
    <div id={service.code.toLowerCase()} className="group border-b-2 border-ink bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 px-4 py-6 transition-colors duration-150 hover:bg-signal/10 md:grid-cols-[6rem_1fr_auto] md:items-center md:gap-x-8">
        <span className="mono-label pt-1 text-teal-brand md:pt-0">{service.code}</span>
        <div>
          <h3 className="text-3xl font-black md:text-4xl">{service.name}</h3>
          <p className="mt-1 max-w-xl text-sm text-muted">{service.description}</p>
        </div>
        {detailHref && (
          <a
            href={detailHref}
            className="mono-label justify-self-start border-2 border-ink px-3 py-1.5 hover:bg-signal group-hover:bg-signal text-ink md:justify-self-end"
          >
            Details
          </a>
        )}
        <span className="mono-label col-span-2 text-muted md:hidden">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </div>
  );
}
