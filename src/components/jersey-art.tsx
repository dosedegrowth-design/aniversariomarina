type Props = {
  primary: string;
  secondary: string;
  accent: string;
  label?: string;
  number?: string;
  className?: string;
};

export default function JerseyArt({
  primary,
  secondary,
  accent,
  label = "BRASIL",
  number = "10",
  className,
}: Props) {
  return (
    <svg
      viewBox="0 0 320 360"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Camisa ${label} número ${number}`}
    >
      <defs>
        <linearGradient id={`bg-${number}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={primary} stopOpacity="1" />
          <stop offset="100%" stopColor={primary} stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id={`sleeve-${number}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={secondary} />
          <stop offset="100%" stopColor={secondary} stopOpacity="0.7" />
        </linearGradient>
        <filter id={`shadow-${number}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="10"
            floodColor="#000"
            floodOpacity="0.35"
          />
        </filter>
      </defs>

      <g filter={`url(#shadow-${number})`}>
        {/* Body */}
        <path
          d="M70 60 L120 40 Q140 70 160 70 Q180 70 200 40 L250 60 L280 110 L240 130 L240 320 Q240 330 230 330 L90 330 Q80 330 80 320 L80 130 L40 110 Z"
          fill={`url(#bg-${number})`}
          stroke={secondary}
          strokeWidth="2"
        />
        {/* Sleeves accent */}
        <path
          d="M40 110 L80 130 L80 170 L50 160 Z"
          fill={`url(#sleeve-${number})`}
        />
        <path
          d="M280 110 L240 130 L240 170 L270 160 Z"
          fill={`url(#sleeve-${number})`}
        />
        {/* Collar */}
        <path
          d="M120 40 Q160 78 200 40 L195 55 Q160 85 125 55 Z"
          fill={secondary}
        />
        {/* Chest badge */}
        <rect
          x="120"
          y="105"
          width="80"
          height="46"
          rx="6"
          fill={accent}
          opacity="0.92"
        />
        <text
          x="160"
          y="130"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill={primary}
          fontFamily="Inter, sans-serif"
          letterSpacing="2"
        >
          {label}
        </text>
        <text
          x="160"
          y="146"
          textAnchor="middle"
          fontSize="8"
          fontWeight="700"
          fill={primary}
          fontFamily="Inter, sans-serif"
          letterSpacing="3"
          opacity="0.7"
        >
          {`★ ${"★ ".repeat(4)}`}
        </text>
        {/* Number */}
        <text
          x="160"
          y="265"
          textAnchor="middle"
          fontSize="110"
          fontWeight="900"
          fill={secondary}
          fontFamily="Bebas Neue, Inter, sans-serif"
          opacity="0.95"
        >
          {number}
        </text>
      </g>
    </svg>
  );
}
