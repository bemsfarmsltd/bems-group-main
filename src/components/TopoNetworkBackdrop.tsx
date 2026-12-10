export default function TopoNetworkBackdrop({
  variant = "ecosystem",
}: {
  variant?: "ecosystem" | "grid";
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle architectural coordinate grid */}
      <div className="absolute inset-0 bg-arch-grid opacity-[0.38] dark:opacity-[0.26]" />

      {/* Soft brand amber radial aura */}
      <div
        className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full blur-3xl opacity-[0.09] dark:opacity-[0.14]"
        style={{
          background:
            "radial-gradient(circle, rgba(251,88,2,0.85) 0%, rgba(251,88,2,0) 70%)",
        }}
      />

      {variant === "ecosystem" && (
        <svg
          className="absolute inset-0 w-full h-full text-ink opacity-[0.07] dark:opacity-[0.11]"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Sweeping topographic contour waves */}
          <g stroke="currentColor" strokeWidth="1">
            <path d="M-80 180 C 240 90, 480 280, 840 160 C 1140 60, 1320 220, 1540 140" />
            <path d="M-80 230 C 260 130, 500 330, 860 210 C 1160 110, 1340 270, 1540 190" />
            <path d="M-80 285 C 280 180, 520 385, 880 265 C 1180 165, 1360 325, 1540 245" />
            <path d="M-80 650 C 220 560, 540 740, 920 620 C 1200 530, 1360 660, 1540 590" />
            <path d="M-80 710 C 240 620, 560 800, 940 680 C 1220 590, 1380 720, 1540 650" />
            <path d="M-80 770 C 260 680, 580 860, 960 740 C 1240 650, 1400 780, 1540 710" />
          </g>

          {/* Minimalist Pan-African network constellation (right field) */}
          <g stroke="#FB5802" strokeOpacity="0.85" strokeWidth="1.15" strokeDasharray="3 5">
            <line x1="1040" y1="220" x2="1145" y2="310" />
            <line x1="1145" y1="310" x2="1275" y2="270" />
            <line x1="1145" y1="310" x2="1190" y2="435" />
            <line x1="1040" y1="220" x2="995" y2="355" />
            <line x1="995" y1="355" x2="1190" y2="435" />
            <line x1="1190" y1="435" x2="1285" y2="520" />
            <line x1="1190" y1="435" x2="1130" y2="590" />
            <line x1="1285" y1="520" x2="1130" y2="590" />
            <line x1="1130" y1="590" x2="1165" y2="710" />
            <line x1="1275" y1="270" x2="1325" y2="395" />
            <line x1="1325" y1="395" x2="1285" y2="520" />
          </g>

          {/* Connected African Hub Nodes */}
          <g fill="#FB5802">
            {[
              [1040, 220, 4],
              [1145, 310, 5],
              [1275, 270, 4],
              [995, 355, 4.5],
              [1190, 435, 6],
              [1325, 395, 4],
              [1285, 520, 4.5],
              [1130, 590, 5],
              [1165, 710, 4],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r * 2.4} fillOpacity="0.22" />
                <circle cx={cx} cy={cy} r={r} />
              </g>
            ))}
          </g>
        </svg>
      )}
    </div>
  );
}
