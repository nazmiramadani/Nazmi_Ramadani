interface TopographyBackgroundProps {
  variant: 'dark' | 'light'
  className?: string
}

/**
 * Motif latar garis kontur topografi SVG berlapis yang lebih kaya dan elegan
 * dilengkapi subtle radial dot/mesh serta aksen glow halus.
 */
export function TopographyBackground({
  variant,
  className = '',
}: TopographyBackgroundProps) {
  const strokeColor =
    variant === 'dark'
      ? 'rgba(148, 163, 184, 0.11)'
      : 'rgba(15, 23, 42, 0.08)'

  const secondaryStroke =
    variant === 'dark'
      ? 'rgba(96, 165, 250, 0.08)'
      : 'rgba(100, 116, 139, 0.055)'

  const accentStroke =
    variant === 'dark'
      ? 'rgba(44, 103, 237, 0.22)'
      : 'rgba(44, 103, 237, 0.13)'

  const dotColor =
    variant === 'dark'
      ? 'rgba(226, 232, 240, 0.12)'
      : 'rgba(15, 23, 42, 0.06)'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Ambient soft gradient wash */}
      {variant === 'dark' ? (
        <>
          <div className="absolute -left-32 top-0 h-[420px] w-[420px] rounded-full bg-[#2C67ED]/14 blur-[130px]" />
          <div className="absolute -right-24 bottom-0 h-[460px] w-[460px] rounded-full bg-indigo-600/12 blur-[140px]" />
          <div className="absolute left-1/2 top-1/2 h-[380px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.04] blur-[120px]" />
        </>
      ) : (
        <>
          <div className="absolute -right-28 top-8 h-[420px] w-[420px] rounded-full bg-[#2C67ED]/[0.07] blur-[120px]" />
          <div className="absolute -left-24 bottom-0 h-[380px] w-[380px] rounded-full bg-sky-400/[0.08] blur-[110px]" />
          <div className="absolute left-1/2 top-1/3 h-[280px] w-[540px] -translate-x-1/2 rounded-full bg-indigo-300/[0.06] blur-[100px]" />
        </>
      )}

      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage: `radial-gradient(${dotColor} 1px, transparent 1px)`,
          backgroundSize: '36px 36px',
          maskImage:
            'radial-gradient(ellipse 85% 80% at 50% 50%, rgba(0,0,0,0.85), transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 80% at 50% 50%, rgba(0,0,0,0.85), transparent 100%)',
        }}
      />

      {/* Garis kontur topografi berlapis */}
      <svg
        className="relative h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke={strokeColor} strokeWidth="1.2">
          <path d="M-80 95 C 120 15, 260 195, 480 115 C 700 35, 860 175, 1120 85 C 1290 25, 1410 105, 1540 65" />
          <path d="M-100 165 C 140 75, 290 270, 520 175 C 740 85, 890 240, 1150 155 C 1310 100, 1430 170, 1560 135" />
          <path d="M-90 240 C 160 145, 320 340, 560 240 C 780 150, 930 310, 1185 225 C 1335 175, 1440 245, 1560 210" />
          <path d="M-110 320 C 180 225, 355 410, 600 310 C 815 220, 970 380, 1220 295 C 1365 245, 1460 315, 1570 285" />
          <path d="M-85 405 C 205 310, 390 485, 640 385 C 855 300, 1010 455, 1260 375 C 1395 330, 1480 400, 1560 370" />
          <path d="M-100 495 C 225 405, 420 560, 675 470 C 895 390, 1050 535, 1300 460 C 1425 420, 1495 485, 1560 460" />
          <path d="M-95 595 C 215 500, 440 650, 705 560 C 925 485, 1085 625, 1335 550 C 1450 515, 1510 570, 1565 550" />
          <path d="M-110 695 C 195 605, 435 750, 725 660 C 950 590, 1115 725, 1360 650 C 1465 618, 1515 670, 1575 645" />
          <path d="M-90 795 C 175 715, 415 845, 735 765 C 975 705, 1150 820, 1385 755 C 1480 730, 1525 775, 1580 755" />
        </g>

        <g stroke={secondaryStroke} strokeWidth="0.95" strokeDasharray="4 6">
          <path d="M-60 290 C 190 190, 380 390, 630 290 C 850 205, 1020 355, 1290 265 C 1410 225, 1490 285, 1570 250" />
          <path d="M-60 645 C 200 545, 420 710, 710 615 C 940 540, 1110 680, 1370 600 C 1475 565, 1525 620, 1580 595" />
        </g>

        <g stroke={accentStroke} strokeWidth="1.25">
          <ellipse cx="220" cy="220" rx="220" ry="125" transform="rotate(-14 220 220)" />
          <ellipse cx="220" cy="220" rx="160" ry="88" transform="rotate(-14 220 220)" />
          <ellipse cx="220" cy="220" rx="102" ry="54" transform="rotate(-14 220 220)" />
          <ellipse cx="220" cy="220" rx="52" ry="26" transform="rotate(-14 220 220)" />

          <ellipse cx="1210" cy="650" rx="250" ry="142" transform="rotate(11 1210 650)" />
          <ellipse cx="1210" cy="650" rx="185" ry="102" transform="rotate(11 1210 650)" />
          <ellipse cx="1210" cy="650" rx="122" ry="64" transform="rotate(11 1210 650)" />
          <ellipse cx="1210" cy="650" rx="64" ry="32" transform="rotate(11 1210 650)" />
        </g>
      </svg>
    </div>
  )
}
