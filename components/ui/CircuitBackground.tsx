'use client'

export default function CircuitBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <svg
        className="w-full h-full opacity-[0.07]"
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizontal traces */}
        <path className="pcb-trace" d="M0 150 L200 150 L220 170 L500 170" stroke="#00FF9F" strokeWidth="1.5" fill="none" />
        <path className="pcb-trace" d="M300 300 L600 300 L620 320 L900 320" stroke="#00FF9F" strokeWidth="1" fill="none" style={{ animationDelay: '1s' }} />
        <path className="pcb-trace" d="M100 500 L400 500 L420 480 L700 480" stroke="#00B4D8" strokeWidth="1.5" fill="none" style={{ animationDelay: '2s' }} />
        <path className="pcb-trace" d="M600 650 L900 650 L920 630 L1200 630" stroke="#00FF9F" strokeWidth="1" fill="none" style={{ animationDelay: '0.5s' }} />
        <path className="pcb-trace" d="M0 400 L150 400 L170 420 L350 420" stroke="#00B4D8" strokeWidth="1" fill="none" style={{ animationDelay: '1.5s' }} />

        {/* Vertical traces */}
        <path className="pcb-trace" d="M200 0 L200 150 L220 170 L220 350" stroke="#00FF9F" strokeWidth="1" fill="none" style={{ animationDelay: '0.8s' }} />
        <path className="pcb-trace" d="M700 200 L700 320 L720 340 L720 600" stroke="#00B4D8" strokeWidth="1.5" fill="none" style={{ animationDelay: '1.2s' }} />
        <path className="pcb-trace" d="M950 0 L950 150 L930 170 L930 500" stroke="#00FF9F" strokeWidth="1" fill="none" style={{ animationDelay: '2.5s' }} />
        <path className="pcb-trace" d="M450 400 L450 480 L470 500 L470 800" stroke="#00B4D8" strokeWidth="1" fill="none" style={{ animationDelay: '0.3s' }} />

        {/* IC pads / component markers */}
        <rect x="196" y="146" width="8" height="8" rx="1" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.6" />
        <rect x="596" y="296" width="8" height="8" rx="1" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.6" />
        <rect x="696" y="476" width="8" height="8" rx="1" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.6" />
        <rect x="916" y="626" width="8" height="8" rx="1" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.6" />
        <rect x="446" y="396" width="8" height="8" rx="1" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.6" />

        {/* Via circles */}
        <circle cx="220" cy="170" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.5" />
        <circle cx="620" cy="320" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.5" />
        <circle cx="420" cy="480" r="4" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.5" />
        <circle cx="920" cy="630" r="4" fill="none" stroke="#00FF9F" strokeWidth="1" opacity="0.5" />
        <circle cx="170" cy="420" r="3" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.5" />
        <circle cx="720" cy="340" r="3" fill="none" stroke="#00B4D8" strokeWidth="1" opacity="0.5" />

        {/* Chip outlines */}
        <rect x="320" y="130" width="80" height="50" rx="2" fill="none" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="320" y1="145" x2="310" y2="145" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="320" y1="155" x2="310" y2="155" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="320" y1="165" x2="310" y2="165" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="400" y1="145" x2="410" y2="145" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="400" y1="155" x2="410" y2="155" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />
        <line x1="400" y1="165" x2="410" y2="165" stroke="#00FF9F" strokeWidth="0.8" opacity="0.3" />

        <rect x="780" y="440" width="100" height="60" rx="2" fill="none" stroke="#00B4D8" strokeWidth="0.8" opacity="0.3" />
        <line x1="780" y1="458" x2="770" y2="458" stroke="#00B4D8" strokeWidth="0.8" opacity="0.3" />
        <line x1="780" y1="470" x2="770" y2="470" stroke="#00B4D8" strokeWidth="0.8" opacity="0.3" />
        <line x1="880" y1="458" x2="890" y2="458" stroke="#00B4D8" strokeWidth="0.8" opacity="0.3" />
        <line x1="880" y1="470" x2="890" y2="470" stroke="#00B4D8" strokeWidth="0.8" opacity="0.3" />

        {/* Ground planes */}
        <path d="M50 700 L100 700 L100 750 L50 750 Z" fill="none" stroke="#00FF9F" strokeWidth="0.5" opacity="0.15" />
        <path d="M1050 50 L1150 50 L1150 120 L1050 120 Z" fill="none" stroke="#00B4D8" strokeWidth="0.5" opacity="0.15" />

        {/* Corner decorations HUD style */}
        <path d="M10 10 L50 10 L50 15" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M10 10 L10 50 L15 50" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M1190 10 L1150 10 L1150 15" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M1190 10 L1190 50 L1185 50" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M10 790 L50 790 L50 785" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
        <path d="M10 790 L10 750 L15 750" stroke="#00FF9F" strokeWidth="1" fill="none" opacity="0.4" />
      </svg>
    </div>
  )
}
