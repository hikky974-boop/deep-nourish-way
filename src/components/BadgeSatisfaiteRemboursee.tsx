type BadgeProps = {
  className?: string;
  style?: React.CSSProperties;
};

export const BadgeSatisfaiteRemboursee = ({ className, style }: BadgeProps) => (
  <svg
    viewBox="0 0 220 250"
    role="img"
    aria-label="Satisfaite ou remboursée : 100 % remboursée, garantie 33 jours"
    className={className}
    style={style}
  >
    <defs>
      <linearGradient id="lunae-badge-gold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f3dca8" />
        <stop offset=".5" stopColor="#c9a96e" />
        <stop offset="1" stopColor="#9c7a3e" />
      </linearGradient>
      <path
        id="lunae-badge-ring"
        d="M110,110 m-68,0 a68,68 0 1,1 136,0 a68,68 0 1,1 -136,0"
        transform="rotate(-90 110 110)"
      />
    </defs>
    <path d="M70 175 L52 240 L78 226 L92 248 L104 182Z" fill="#8c2433" />
    <path d="M150 175 L168 240 L142 226 L128 248 L116 182Z" fill="#6e1b28" />
    <polygon
      points="110.00,6.00 118.37,14.37 128.06,7.58 134.85,17.27 145.57,12.27 150.57,22.99 162.00,19.93 165.06,31.36 176.85,30.33 177.88,42.12 189.67,43.15 188.64,54.94 200.07,58.00 197.01,69.43 207.73,74.43 202.73,85.15 212.42,91.94 205.63,101.63 214.00,110.00 205.63,118.37 212.42,128.06 202.73,134.85 207.73,145.57 197.01,150.57 200.07,162.00 188.64,165.06 189.67,176.85 177.88,177.88 176.85,189.67 165.06,188.64 162.00,200.07 150.57,197.01 145.57,207.73 134.85,202.73 128.06,212.42 118.37,205.63 110.00,214.00 101.63,205.63 91.94,212.42 85.15,202.73 74.43,207.73 69.43,197.01 58.00,200.07 54.94,188.64 43.15,189.67 42.12,177.88 30.33,176.85 31.36,165.06 19.93,162.00 22.99,150.57 12.27,145.57 17.27,134.85 7.58,128.06 14.37,118.37 6.00,110.00 14.37,101.63 7.58,91.94 17.27,85.15 12.27,74.43 22.99,69.43 19.93,58.00 31.36,54.94 30.33,43.15 42.12,42.12 43.15,30.33 54.94,31.36 58.00,19.93 69.43,22.99 74.43,12.27 85.15,17.27 91.94,7.58 101.63,14.37"
      fill="url(#lunae-badge-gold)"
    />
    <circle cx="110" cy="110" r="90" fill="#213d32" />
    <circle cx="110" cy="110" r="84" fill="none" stroke="#e2c58e" strokeWidth="1.5" />
    <circle cx="110" cy="110" r="54" fill="none" stroke="#e2c58e" strokeWidth="1" opacity=".6" />
    <text fontSize="11.5" letterSpacing="1" fill="#f3dca8" fontWeight="700" fontFamily="inherit">
      <textPath href="#lunae-badge-ring" startOffset="0" textLength="418" lengthAdjust="spacing">
        SATISFAITE OU REMBOURSÉE ✦ GARANTIE 33 JOURS ✦
      </textPath>
    </text>
    <path
      d="M110 66 l3.2 6.6 7.2 1 -5.2 5 1.3 7.1 -6.5 -3.4 -6.5 3.4 1.3 -7.1 -5.2 -5 7.2 -1z"
      fill="#e2c58e"
    />
    <text x="110" y="122" textAnchor="middle" fontSize="31" fontWeight="700" fill="#ffffff" fontFamily="inherit">
      100 %
    </text>
    <text
      x="110"
      y="142"
      textAnchor="middle"
      fontSize="10.5"
      letterSpacing="1.5"
      fontWeight="700"
      fill="#e2c58e"
      fontFamily="inherit"
    >
      REMBOURSÉE
    </text>
  </svg>
);

export default BadgeSatisfaiteRemboursee;
