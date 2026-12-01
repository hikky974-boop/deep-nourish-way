type BadgeProps = {
  className?: string;
  style?: React.CSSProperties;
};

export const BadgeUniqueFrance = ({ className, style }: BadgeProps) => (
  <svg
    viewBox="0 0 220 236"
    role="img"
    aria-label="Unique en France : audios 33 jours, bouton urgence, coach IA 24/7"
    className={className}
    style={style}
  >
    <defs>
      <linearGradient id="lunae-badge-silver" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#ffffff" />
        <stop offset=".35" stopColor="#d9dde3" />
        <stop offset=".6" stopColor="#a7aeb8" />
        <stop offset=".8" stopColor="#e9ecf0" />
        <stop offset="1" stopColor="#8a919b" />
      </linearGradient>
      <radialGradient id="lunae-badge-navy" cx=".4" cy=".35" r=".8">
        <stop offset="0" stopColor="#2b3a5c" />
        <stop offset="1" stopColor="#141c30" />
      </radialGradient>
      <path
        id="lunae-badge-ring-2"
        d="M110,110 m-68,0 a68,68 0 1,1 136,0 a68,68 0 1,1 -136,0"
        transform="rotate(-90 110 110)"
      />
    </defs>
    <polygon
      points="110.00,9.00 119.93,15.52 131.00,11.21 139.36,19.65 151.08,17.73 157.50,27.73 169.37,28.29 173.57,39.40 185.06,42.42 186.86,54.16 197.47,59.50 196.79,71.36 206.06,78.79 202.92,90.25 210.45,99.44 205.00,110.00 210.45,120.56 202.92,129.75 206.06,141.21 196.79,148.64 197.47,160.50 186.86,165.84 185.06,177.58 173.57,180.60 169.37,191.71 157.50,192.27 151.08,202.27 139.36,200.35 131.00,208.79 119.93,204.48 110.00,211.00 100.07,204.48 89.00,208.79 80.64,200.35 68.92,202.27 62.50,192.27 50.63,191.71 46.43,180.60 34.94,177.58 33.14,165.84 22.53,160.50 23.21,148.64 13.94,141.21 17.08,129.75 9.55,120.56 15.00,110.00 9.55,99.44 17.08,90.25 13.94,78.79 23.21,71.36 22.53,59.50 33.14,54.16 34.94,42.42 46.43,39.40 50.63,28.29 62.50,27.73 68.92,17.73 80.64,19.65 89.00,11.21 100.07,15.52"
      fill="url(#lunae-badge-silver)"
      stroke="#8a919b"
      strokeWidth=".8"
    />
    <circle cx="110" cy="110" r="88" fill="url(#lunae-badge-navy)" />
    <circle cx="110" cy="110" r="83" fill="none" stroke="#dfe3e8" strokeWidth="1.4" />
    <circle cx="110" cy="110" r="53" fill="none" stroke="#dfe3e8" strokeWidth="1" opacity=".55" />
    <text fontSize="9.6" letterSpacing=".6" fill="#e8ebef" fontWeight="700" fontFamily="inherit">
      <textPath href="#lunae-badge-ring-2" startOffset="0" textLength="418" lengthAdjust="spacing">
        AUDIOS 33 JOURS ✦ BOUTON URGENCE ✦ COACH IA 24/7 ✦
      </textPath>
    </text>
    <g fill="#dfe3e8">
      <path d="M96 70 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.2 -3 4.4 -.6z" />
      <path d="M110 64 l2.6 5.4 5.9.8 -4.3 4.1 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.3 -4.1 5.9 -.8z" />
      <path d="M124 70 l2 4 4.4 .6 -3.2 3 .8 4.4 -4 -2.1 -4 2.1 .8 -4.4 -3.2 -3 4.4 -.6z" />
    </g>
    <text x="110" y="120" textAnchor="middle" fontSize="27" fontWeight="800" fill="#ffffff" fontFamily="inherit">
      UNIQUE
    </text>
    <text
      x="110"
      y="146"
      textAnchor="middle"
      fontSize="10.5"
      letterSpacing="1.6"
      fontWeight="700"
      fill="#c9ced6"
      fontFamily="inherit"
    >
      EN FRANCE
    </text>
    <path
      d="M40 196 L180 196 L172 214 L180 232 L40 232 L48 214Z"
      fill="url(#lunae-badge-silver)"
      stroke="#8a919b"
      strokeWidth=".8"
    />
    <text
      x="110"
      y="218"
      textAnchor="middle"
      fontSize="11"
      letterSpacing="1.4"
      fontWeight="800"
      fill="#1b2540"
      fontFamily="inherit"
    >
      LUNAÉ · 2026
    </text>
  </svg>
);

export default BadgeUniqueFrance;
