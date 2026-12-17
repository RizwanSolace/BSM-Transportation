type LogoProps = {
  variant?: 'light' | 'reversed' | 'mark';
  className?: string;
};

const TEAL = '#252b23';
const SIGNAL = '#ff6737';

export function LogoMark({ size = 44, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} role="img" aria-label="Lirio Transportation mark">
      <rect x="1" y="1" width="46" height="46" rx="10" fill={TEAL} stroke="none" />
      <rect x="9" y="9" width="4.5" height="30" fill={SIGNAL} />
      {/* upper crate: smaller, top of the B */}
      <g>
        <rect x="17" y="10" width="20" height="12" rx="1.5" fill="#FFFFFF" />
        <path d="M31 13.5 34.5 16 31 18.5" fill="none" stroke={TEAL} strokeWidth="2.4" strokeLinecap="square" />
        <line x1="17" y1="13" x2="37" y2="13" stroke={TEAL} strokeWidth="1" opacity="0.35" />
        <line x1="17" y1="19" x2="37" y2="19" stroke={TEAL} strokeWidth="1" opacity="0.35" />
      </g>
      {/* lower crate: larger, bottom of the B */}
      <g>
        <rect x="17" y="25" width="22" height="14" rx="1.5" fill="#FFFFFF" />
        <path d="M32.5 29.5 36.5 32 32.5 34.5" fill="none" stroke={TEAL} strokeWidth="2.4" strokeLinecap="square" />
        <line x1="17" y1="29" x2="39" y2="29" stroke={TEAL} strokeWidth="1" opacity="0.35" />
        <line x1="17" y1="35" x2="39" y2="35" stroke={TEAL} strokeWidth="1" opacity="0.35" />
      </g>
    </svg>
  );
}

export default function Logo({ variant = 'light', className = '' }: LogoProps) {
  if (variant === 'mark') return <LogoMark size={44} className={className} />;

  const text = variant === 'reversed' ? '#F7FAFB' : 'var(--c-ink)';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark size={44} />
      <span className="flex flex-col">
        <span
          className="font-display font-black text-3xl leading-none tracking-wide"
          style={{ color: text }}
        >
          Lirio
        </span>
        <span
          className="mono-label"
          style={{ color: text, fontSize: '0.5625rem', letterSpacing: '0.22em' }}
        >
          Transportation LLC
        </span>
      </span>
    </span>
  );
}
