import type { VisualType } from '../data/questions';

export function SceneVisual({ type }: { type: VisualType }) {
  switch (type) {
    case 'lane-positions':
      return (
        <div className="visual-card" aria-label="Lane Positions 1, 2, and 3 diagram">
          <svg viewBox="0 0 320 118" className="visual-svg">
            <rect x="0" y="0" width="320" height="118" rx="12" fill="#0c0c10" />
            {/* Road */}
            <rect x="30" y="14" width="260" height="90" rx="6" fill="#1f2937" />
            {/* Yellow left edge / White right edge */}
            <line x1="34" y1="14" x2="34" y2="104" stroke="#ff6b00" strokeWidth="3" />
            <line x1="286" y1="14" x2="286" y2="104" stroke="#e5e7eb" strokeWidth="3" />
            {/* Oil strip in center */}
            <rect x="138" y="14" width="44" height="90" fill="#0f172a" opacity="0.65" />
            {/* 3 Lane Position guides */}
            <line x1="118" y1="14" x2="118" y2="104" stroke="#475569" strokeDasharray="5 5" strokeWidth="1.5" />
            <line x1="202" y1="14" x2="202" y2="104" stroke="#475569" strokeDasharray="5 5" strokeWidth="1.5" />
            {/* Position Badges */}
            <circle cx="76" cy="58" r="18" fill="#10b981" opacity="0.22" stroke="#10b981" strokeWidth="2" />
            <text x="76" y="63" textAnchor="middle" fill="#10b981" fontSize="14" fontWeight="800">1</text>
            <text x="76" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">LEFT</text>

            <circle cx="160" cy="58" r="18" fill="#ff6b00" opacity="0.2" stroke="#ff6b00" strokeWidth="2" />
            <text x="160" y="63" textAnchor="middle" fill="#ff6b00" fontSize="14" fontWeight="800">2</text>
            <text x="160" y="92" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="600">CENTER (OIL)</text>

            <circle cx="244" cy="58" r="18" fill="#38bdf8" opacity="0.22" stroke="#38bdf8" strokeWidth="2" />
            <text x="244" y="63" textAnchor="middle" fill="#38bdf8" fontSize="14" fontWeight="800">3</text>
            <text x="244" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="10" fontWeight="600">RIGHT</text>
          </svg>
        </div>
      );

    case 'rain-tracks':
      return (
        <div className="visual-card" aria-label="Rain tire tracks diagram">
          <svg viewBox="0 0 320 118" className="visual-svg">
            <rect x="0" y="0" width="320" height="118" rx="12" fill="#0c0c10" />
            <rect x="30" y="14" width="260" height="90" rx="6" fill="#1e293b" />
            {/* Car tire tracks (dry/clean) */}
            <rect x="64" y="14" width="34" height="90" fill="#10b981" opacity="0.25" />
            <rect x="222" y="14" width="34" height="90" fill="#10b981" opacity="0.25" />
            {/* Slick center */}
            <rect x="136" y="14" width="48" height="90" fill="#ef4444" opacity="0.22" />
            <text x="81" y="56" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">TIRE</text>
            <text x="81" y="70" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">TRACK</text>
            <text x="160" y="56" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="800">SLICK</text>
            <text x="160" y="70" textAnchor="middle" fill="#f87171" fontSize="11" fontWeight="800">OIL</text>
            <text x="239" y="56" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">TIRE</text>
            <text x="239" y="70" textAnchor="middle" fill="#34d399" fontSize="11" fontWeight="800">TRACK</text>
          </svg>
        </div>
      );

    case 'brake-split':
      return (
        <div className="visual-card" aria-label="Front vs Rear braking power diagram">
          <svg viewBox="0 0 320 100" className="visual-svg">
            <rect x="0" y="0" width="320" height="100" rx="12" fill="#0c0c10" />
            <text x="20" y="28" fill="#cbd5e1" fontSize="12" fontWeight="700">STOPPING POWER SPLIT</text>
            <rect x="20" y="42" width="196" height="32" rx="8" fill="#ff6b00" />
            <rect x="222" y="42" width="78" height="32" rx="8" fill="#334155" />
            <text x="118" y="63" textAnchor="middle" fill="#0b1020" fontSize="13" fontWeight="900">FRONT: 70%+</text>
            <text x="261" y="63" textAnchor="middle" fill="#e2e8f0" fontSize="12" fontWeight="700">REAR ~30%</text>
          </svg>
        </div>
      );

    case 'intersection-car':
      return (
        <div className="visual-card" aria-label="Intersection hazard diagram">
          <svg viewBox="0 0 320 118" className="visual-svg">
            <rect x="0" y="0" width="320" height="118" rx="12" fill="#0c0c10" />
            {/* Main road + side street */}
            <rect x="20" y="36" width="280" height="46" fill="#1f2937" />
            <rect x="175" y="10" width="52" height="98" fill="#1f2937" />
            {/* Rider */}
            <rect x="62" y="52" width="28" height="12" rx="6" fill="#10b981" />
            <text x="76" y="46" textAnchor="middle" fill="#34d399" fontSize="10" fontWeight="800">YOU</text>
            {/* Waiting car */}
            <rect x="188" y="14" width="26" height="20" rx="4" fill="#ef4444" />
            <text x="201" y="28" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="800">CAR</text>
            {/* Danger arrow */}
            <line x1="201" y1="36" x2="201" y2="56" stroke="#ff6b00" strokeWidth="2.5" strokeDasharray="4 3" />
            <text x="112" y="102" fill="#ff6b00" fontSize="11" fontWeight="700">COVER CONTROLS • REDUCE SPEED</text>
          </svg>
        </div>
      );

    case 'group-stagger':
      return (
        <div className="visual-card" aria-label="Staggered group riding formation diagram">
          <svg viewBox="0 0 320 118" className="visual-svg">
            <rect x="0" y="0" width="320" height="118" rx="12" fill="#0c0c10" />
            <rect x="20" y="20" width="280" height="78" rx="6" fill="#1f2937" />
            {/* 4 bikes staggered */}
            <circle cx="255" cy="40" r="11" fill="#ff6b00" />
            <text x="255" y="44" textAnchor="middle" fill="#0b1020" fontSize="10" fontWeight="900">1</text>
            <circle cx="195" cy="76" r="11" fill="#38bdf8" />
            <text x="195" y="80" textAnchor="middle" fill="#0b1020" fontSize="10" fontWeight="900">2</text>
            <circle cx="135" cy="40" r="11" fill="#10b981" />
            <text x="135" y="44" textAnchor="middle" fill="#0b1020" fontSize="10" fontWeight="900">3</text>
            <circle cx="75" cy="76" r="11" fill="#94a3b8" />
            <text x="75" y="80" textAnchor="middle" fill="#0b1020" fontSize="10" fontWeight="900">4</text>
            <text x="255" y="64" textAnchor="middle" fill="#ff6b00" fontSize="9" fontWeight="700">LEADER</text>
            <text x="195" y="95" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="700">NEW RIDER</text>
            <text x="195" y="34" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontWeight="700">2 SEC SAME TRACK</text>
          </svg>
        </div>
      );

    case 'swerve-press':
      return (
        <div className="visual-card" aria-label="Countersteering and swerve press diagram">
          <svg viewBox="0 0 320 100" className="visual-svg">
            <rect x="0" y="0" width="320" height="100" rx="12" fill="#0c0c10" />
            <rect x="24" y="20" width="128" height="60" rx="10" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="88" y="45" textAnchor="middle" fill="#38bdf8" fontSize="12" fontWeight="800">PRESS LEFT</text>
            <text x="88" y="65" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">→ LEAN & GO LEFT</text>
            <rect x="168" y="20" width="128" height="60" rx="10" fill="#1e293b" stroke="#ff6b00" strokeWidth="1.5" />
            <text x="232" y="45" textAnchor="middle" fill="#ff6b00" fontSize="12" fontWeight="800">PRESS RIGHT</text>
            <text x="232" y="65" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="600">→ LEAN & GO RIGHT</text>
          </svg>
        </div>
      );

    case 'hand-signals':
      return (
        <div className="visual-card" aria-label="Motorcycle hand signals diagram">
          <svg viewBox="0 0 320 100" className="visual-svg">
            <rect x="0" y="0" width="320" height="100" rx="12" fill="#0c0c10" />
            <rect x="14" y="16" width="92" height="68" rx="8" fill="#1e293b" />
            <text x="60" y="42" textAnchor="middle" fill="#ff6b00" fontSize="12" fontWeight="800">ARM OUT</text>
            <text x="60" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">← LEFT</text>

            <rect x="114" y="16" width="92" height="68" rx="8" fill="#1e293b" />
            <text x="160" y="42" textAnchor="middle" fill="#10b981" fontSize="12" fontWeight="800">ARM UP 90°</text>
            <text x="160" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">RIGHT →</text>

            <rect x="214" y="16" width="92" height="68" rx="8" fill="#1e293b" />
            <text x="260" y="42" textAnchor="middle" fill="#ef4444" fontSize="12" fontWeight="800">ARM DOWN</text>
            <text x="260" y="64" textAnchor="middle" fill="#e2e8f0" fontSize="11" fontWeight="700">SLOW / STOP</text>
          </svg>
        </div>
      );
  }
}
