import { Link } from 'react-router-dom';
import Logo from '@/components/Logo';

const SERVICE_LINKS = [
  { label: 'LTL freight', to: '/services#ltl' },
  { label: 'Appliance delivery', to: '/services#app' },
  { label: 'National distribution', to: '/services#nds' },
  { label: 'On demand delivery', to: '/services#odd' },
  { label: 'Furniture assembly', to: '/services#fas' },
];

const COMPANY_LINKS = [
  { label: 'About us', to: '/about' },
  { label: 'Get a quote', to: '/quote' },
  { label: 'Home', to: '/' },
];

export default function Footer() {
  return (
    <footer className="border-t-[6px] border-signal bg-deep text-surface">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <Logo variant="reversed" />
          <p className="mt-4 max-w-sm text-sm text-ice/70">
            Residential and commercial courier and LTL freight, out of Milwaukee, Wisconsin.
            On the road since 2020.
          </p>
          <p className="mono-label mt-6 text-ice/50">Milwaukee, WI &middot; Est. 2020</p>
        </div>

        <nav aria-label="Services">
          <p className="mono-label text-signal">Services</p>
          <ul className="mt-3 space-y-2 text-sm">
            {SERVICE_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-signal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className="mono-label text-signal">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            {COMPANY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-signal">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-ice/15">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 md:flex-row md:items-center md:justify-between">
          <p className="mono-label text-ice/50">&copy; {new Date().getFullYear()} Lirio Transportation LLC</p>
          <p className="mono-label text-ice/50">Freight &middot; Courier &middot; Milwaukee</p>
        </div>
      </div>
    </footer>
  );
}
