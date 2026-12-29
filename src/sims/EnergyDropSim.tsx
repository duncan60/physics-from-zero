import { useId, useState, type CSSProperties } from 'react';

const startHeight = 5;
const weight = 10; // 1 公斤，g 取 10 公尺/秒²
const total = weight * startHeight;

export function EnergyDropSim(): React.JSX.Element {
  const sliderId = useId();
  const [distance, setDistance] = useState(0);
  const height = startHeight - distance;
  const potential = weight * height;
  const kinetic = total - potential;
  const readout = `離地 ${height} 公尺，重力位能 ${potential} J，動能 ${kinetic} J，力學能 ${total} J`;

  return (
    <div className="energy-lab">
      <svg viewBox="0 0 320 192" role="img" aria-label={readout}>
        <path d="M42 20V170 M14 181H100" stroke="var(--border-strong)" strokeWidth="2" />
        {Array.from({ length: startHeight + 1 }, (_, h) => (
          <g key={h} transform={`translate(42 ${170 - h * 30})`}>
            <path d="M0 0h8" stroke="currentColor" />
            <text x="-7" y="5" textAnchor="end" fontSize="14" fill="currentColor">{h} m</text>
          </g>
        ))}
        <path d="M75 20V170" stroke="var(--border-strong)" strokeDasharray="3 5" />
        <g transform={`translate(75 ${170 - height * 30})`}>
          <circle r="11" fill="var(--sim-ball)" />
          <circle cx="-3" cy="-4" r="3" fill="white" opacity=".75" />
        </g>
        {[
          { label: '重力位能', value: potential, color: 'var(--info)' },
          { label: '動能', value: kinetic, color: 'var(--primary-text)' },
          { label: '力學能', value: total, color: 'var(--text)' },
        ].map(({ label, value, color }, index) => (
          <g key={label} transform={`translate(120 ${30 + index * 57})`} fill={color} fontSize="17" fontWeight="700">
            <text>{label}</text>
            <text x="184" textAnchor="end">{value} J</text>
            <rect y="11" width="184" height="14" rx="5" fill="var(--border)" />
            <rect y="11" width={184 * value / total} height="14" rx="5" />
          </g>
        ))}
      </svg>
      <div className="lp-slider-head">
        <label className="lp-slider-label" htmlFor={sliderId}>落下距離</label>
        <span className="lp-slider-value" aria-hidden="true">{distance} 公尺</span>
      </div>
      <input
        id={sliderId}
        type="range"
        className="lp-slider-input"
        min={0}
        max={startHeight}
        step={0.5}
        value={distance}
        aria-valuetext={`落下 ${distance} 公尺，${readout}`}
        onChange={(event) => setDistance(event.target.valueAsNumber)}
        style={{ '--lp-slider-fill': `${100 * distance / startHeight}%` } as CSSProperties}
      />
      <div className="lp-slider-scale" aria-hidden="true"><span>剛放手</span><span>剛碰地前</span></div>
    </div>
  );
}
