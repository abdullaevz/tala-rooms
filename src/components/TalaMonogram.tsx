interface TalaMonogramProps {
  className?: string;
  light?: boolean;
  compact?: boolean;
}

export function TalaMonogram({ className = '', light = false, compact = false }: TalaMonogramProps) {
  const strokeColor = light ? '#F4EFE6' : '#1C1B18';
  const accentColor = light ? '#C4A476' : '#9A7B4F';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={compact ? 30 : 38}
        height={compact ? 24 : 30}
        viewBox="0 0 48 36"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 29L15.5 9.5L24 22L31.5 12L45 29"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M11.5 29L18.5 18.5L24 26L30.5 17L38 29"
          stroke={accentColor}
          strokeWidth="1.15"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <line x1="2" y1="32.5" x2="46" y2="32.5" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-display tracking-[0.26em] uppercase ${
            compact ? 'text-[17px]' : 'text-[20px]'
          } ${light ? 'text-[#F4EFE6]' : 'text-[#1C1B18]'}`}
        >
          TALA
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[9px] font-medium tracking-[0.28em] uppercase ${
              light ? 'text-[#F4EFE6]/70' : 'text-[#5A564D]'
            }`}
          >
            Rooms Hotel &amp; Restaurant
          </span>
        )}
      </div>
    </div>
  );
}
