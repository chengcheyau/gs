import React from 'react';
import { MoonPhase } from '../types';

interface EarthMoonSkyViewProps {
  currentDay: number;
  currentPhase: MoonPhase;
  orbitalAngle: number; // 0 to 360 degrees
  className?: string;
}

export const EarthMoonSkyView: React.FC<EarthMoonSkyViewProps> = ({
  currentDay,
  currentPhase,
  orbitalAngle,
  className = ''
}) => {
  // Illumination fraction (0 to 1)
  // angle in radians
  const rad = (orbitalAngle * Math.PI) / 180;
  const illuminationFraction = (1 - Math.cos(rad)) / 2;
  const illuminationPercent = Math.round(illuminationFraction * 100);

  // Is waxing (growing, right side lit: 0 < angle < 180) vs waning (shrinking, left side lit: 180 < angle < 360)
  const isWaxing = orbitalAngle >= 0 && orbitalAngle < 180;
  const isWaning = orbitalAngle >= 180 && orbitalAngle < 360;

  // Let's compute the SVG path for the Moon's illuminated portion
  // Center (100, 100), Radius 80
  const cx = 100;
  const cy = 100;
  const r = 80;

  // Terminator x radius: cos(rad) * r
  // If angle in [0, 180]: right side is lit.
  // When angle = 0: dark
  // When angle = 90: rx = 0 (straight line down center)
  // When angle = 180: full
  // When angle = 270: rx = 0 (straight line down center)
  const termRx = Math.abs(Math.cos(rad)) * r;
  const sweepOuter = isWaxing ? 1 : 0;
  // If angle < 90 or > 270 (crescent), inner curve bends same way
  // If angle >= 90 and angle <= 270 (gibbous/full), inner curve bends opposite way
  const isGibbousOrFull = orbitalAngle >= 90 && orbitalAngle <= 270;
  const sweepInner = (isWaxing && isGibbousOrFull) || (isWaning && !isGibbousOrFull) ? 1 : 0;

  let litPath = '';
  if (orbitalAngle === 0 || orbitalAngle === 360) {
    litPath = ''; // Dark new moon
  } else if (Math.abs(orbitalAngle - 180) < 1) {
    // Full circle
    litPath = `M ${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r} Z`;
  } else {
    // Semi-circle on bright side + ellipse for terminator
    // Outer arc from (cx, cy - r) to (cx, cy + r)
    // Then arc back via terminator
    litPath = `
      M ${cx} ${cy - r}
      A ${r} ${r} 0 0 ${sweepOuter} ${cx} ${cy + r}
      A ${termRx} ${r} 0 0 ${sweepInner} ${cx} ${cy - r}
      Z
    `;
  }

  // Observer sky position calculation (approximate altitude & direction based on phase)
  // New Moon: with Sun (East 6am, South 12pm, West 6pm)
  // First Quarter: South at 6pm, West at 12am
  // Full Moon: East at 6pm, South at 12am, West at 6am
  // Third Quarter: East at 12am, South at 6am
  const skyAzimuth = (orbitalAngle * 0.9) % 360;

  return (
    <div
      id="earth-moon-sky-card"
      className={`bg-slate-900/60 backdrop-blur-md rounded-3xl border border-slate-700 p-5 shadow-2xl flex flex-col ${className}`}
    >
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-400 animate-pulse shadow-[0_0_8px_rgba(250,204,21,0.6)]"></div>
          <h3 className="font-bold text-white text-sm sm:text-base tracking-wide flex items-center gap-1.5">
            <span>地球觀察者視角 (香港夜空實況)</span>
          </h3>
        </div>
        <span className="text-xs px-3 py-0.5 rounded-full font-bold bg-yellow-500/20 text-yellow-400 border border-yellow-500/40">
          {currentPhase.lunarDayText}
        </span>
      </div>

      {/* Telescope Viewport Graphic */}
      <div className="relative aspect-square w-full max-w-[230px] mx-auto mb-4 rounded-full bg-[#020617] p-2 border-2 border-slate-700 shadow-inner flex items-center justify-center overflow-hidden">
        {/* Subtle telescope crosshairs / grid */}
        <div className="absolute inset-0 border border-blue-500/20 rounded-full pointer-events-none"></div>
        <div className="absolute w-full h-[1px] bg-blue-500/20 top-1/2 left-0 pointer-events-none"></div>
        <div className="absolute h-full w-[1px] bg-blue-500/20 left-1/2 top-0 pointer-events-none"></div>
        
        {/* Star speckles in telescope view */}
        <div className="absolute inset-0 opacity-50 pointer-events-none">
          <div className="absolute top-4 left-8 w-1 h-1 bg-white rounded-full"></div>
          <div className="absolute top-16 right-10 w-0.5 h-0.5 bg-blue-200 rounded-full"></div>
          <div className="absolute bottom-8 left-12 w-0.5 h-0.5 bg-yellow-100 rounded-full"></div>
          <div className="absolute bottom-12 right-7 w-1 h-1 bg-white rounded-full"></div>
        </div>

        {/* Moon Disk SVG */}
        <svg
          id="moon-telescope-svg"
          viewBox="0 0 200 200"
          className="w-full h-full drop-shadow-[0_0_18px_rgba(250,204,21,0.4)]"
        >
          <defs>
            {/* Lunar surface texture pattern */}
            <radialGradient id="moonDarkGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="90%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </radialGradient>
            <radialGradient id="moonLitGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="40%" stopColor="#fef08a" />
              <stop offset="85%" stopColor="#facc15" />
              <stop offset="100%" stopColor="#ca8a04" />
            </radialGradient>
            <filter id="moonGlow">
              <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Dark moon outline (the unlit part) */}
          <circle
            cx="100"
            cy="100"
            r="80"
            fill="url(#moonDarkGradient)"
            stroke="#334155"
            strokeWidth="1.5"
          />

          {/* Faint craters on the dark side */}
          <circle cx="85" cy="80" r="14" fill="#0f172a" opacity="0.6" />
          <circle cx="120" cy="115" r="18" fill="#0f172a" opacity="0.6" />
          <circle cx="75" cy="130" r="10" fill="#0f172a" opacity="0.6" />

          {/* Illuminated Moon Path */}
          {litPath && (
            <path
              d={litPath}
              fill="url(#moonLitGradient)"
              filter="url(#moonGlow)"
            />
          )}

          {/* Lunar Maria details over the lit part */}
          {litPath && (
            <g opacity="0.25" fill="#854d0e">
              <ellipse cx="90" cy="75" rx="14" ry="12" />
              <ellipse cx="125" cy="85" rx="16" ry="14" />
              <ellipse cx="95" cy="120" rx="18" ry="15" />
              <ellipse cx="130" cy="130" rx="12" ry="10" />
            </g>
          )}

          {/* Cardinal direction labels in sky for observer (East=Left, West=Right from Earth northern hemisphere looking South) */}
          <text x="14" y="105" fill="#94a3b8" fontSize="11" fontWeight="bold">東 (左)</text>
          <text x="150" y="105" fill="#94a3b8" fontSize="11" fontWeight="bold">西 (右)</text>
        </svg>

        {/* Overlay Compass Badge */}
        <div className="absolute bottom-2 text-[10px] text-blue-400 font-mono tracking-wider bg-slate-900/80 px-2.5 py-0.5 rounded-full border border-blue-500/40">
          望遠鏡視場 × 40
        </div>
      </div>

      {/* Quick Phase Info Breakdown */}
      <div className="bg-slate-950/70 rounded-2xl p-3.5 border border-slate-800 text-xs space-y-2 mb-3">
        <div className="flex items-center justify-between">
          <span className="text-slate-400">當前月相名稱：</span>
          <span className="font-bold text-yellow-400 text-sm">{currentPhase.name}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">受光面可見比例：</span>
          <span className="font-semibold text-slate-200">{illuminationPercent}%</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-slate-400">發亮方位特徵：</span>
          <span className="text-yellow-200 font-medium">{currentPhase.illuminatedSide}</span>
        </div>
        <div className="flex items-start justify-between gap-2 pt-1.5 border-t border-slate-800">
          <span className="text-slate-400 shrink-0">觀測升落時間：</span>
          <span className="text-slate-300 text-right">{currentPhase.risingAndSetting}</span>
        </div>
      </div>

      {/* Memory Mnemonic Chip */}
      <div className="bg-gradient-to-br from-blue-900/40 to-indigo-950/40 border border-blue-500/30 rounded-2xl p-2.5 text-center shadow-md">
        <div className="text-[11px] text-blue-400 font-bold uppercase tracking-wider mb-0.5">五年級記憶口訣</div>
        <div className="text-xs text-yellow-300 font-bold">{currentPhase.mnemonic}</div>
      </div>
    </div>
  );
};
