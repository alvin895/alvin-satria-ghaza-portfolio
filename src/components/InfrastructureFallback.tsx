export default function InfrastructureFallback() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 390 390"
      className="absolute inset-0 h-full w-full"
      fill="none"
    >
      <defs>
        <linearGradient id="workflow-fallback-line" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#E5484D" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="#FFB3AE" stopOpacity="0.8" />
          <stop offset="1" stopColor="#E5484D" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {[
        [32, 58], [146, 58], [260, 58],
        [260, 166], [146, 166], [32, 166],
        [32, 274], [146, 274], [260, 274],
      ].map(([x, y], index) => (
        <g key={index}>
          <rect x={x} y={y} width="84" height="58" rx="8" fill="#08090D" stroke={index === 4 || index === 8 ? "#FFB3AE" : "#E5484D"} strokeOpacity="0.58" />
          <circle cx={x + 42} cy={y + 20} r="4" fill="#FFB3AE" fillOpacity="0.9" />
          <text x={x + 42} y={y + 43} fill="#A5A8B3" fontSize="7" textAnchor="middle" fontFamily="monospace">0{index + 1}</text>
        </g>
      ))}
      <path d="M116 87H146M230 87H260M302 116V166M260 195H230M146 195H116M74 224V274M116 303H146M230 303H260" stroke="url(#workflow-fallback-line)" strokeWidth="2" strokeDasharray="5 5" />
    </svg>
  );
}
