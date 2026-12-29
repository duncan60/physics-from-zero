import { Lab, Playback, usePlayback } from './Lab';
import { SimRange } from './SimRange';

const startHeight = 5;
const weight = 10; // 1 公斤，g 取 10 公尺/秒²
const total = weight * startHeight;

export function EnergyDropSim(): React.JSX.Element {
  // 以四分之一速播放。由靜止自由落下，s = ½gt²。
  const clock = usePlayback(4);
  const distance = Number((5 * (clock.time / 4) ** 2).toFixed(2));
  const height = Number((startHeight - distance).toFixed(2));
  const potential = Number((weight * height).toFixed(1));
  const kinetic = Number((total - potential).toFixed(1));
  const readout = `離地 ${height} 公尺，重力位能 ${potential} J，動能 ${kinetic} J，力學能 ${total} J`;

  return (
    <Lab title="能量轉換塔" scene={
      <svg viewBox="0 0 320 192" role="img" aria-label={readout}>
        <rect x="49" y="4" width="52" height="178" rx="16" fill="#0a1536" stroke="#425487" />
        <ellipse cx="75" cy="181" rx={8 + distance * 2} ry="3" fill="#71bdff" opacity={.15 + distance / 10} />
        <path d="M42 20V170 M14 181H100" stroke="var(--border-strong)" strokeWidth="2" />
        {Array.from({ length: startHeight + 1 }, (_, h) => (
          <g key={h} transform={`translate(42 ${170 - h * 30})`}>
            <path d="M0 0h8" stroke="currentColor" />
            <text x="-7" y="5" textAnchor="end" fontSize="14" fill="currentColor">{h} m</text>
          </g>
        ))}
        <path d="M75 20V170" stroke="var(--border-strong)" strokeDasharray="3 5" />
        <g transform={`translate(75 ${170 - height * 30})`}>
          <circle r="11" fill="var(--sim-ball)" stroke="#ffefb2" strokeWidth="1.5" color="#ff9900" className="lab-glow" />
          <path d="M-9 3Q0 10 9 0" stroke="#ea7123" strokeWidth="2" fill="none" />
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
            {Array.from({length:9}, (_, i) => <path key={i} d={`M${18.4 * (i+1)} 11v14`} stroke="#111c43" strokeWidth="2"/>)}
          </g>
        ))}
      </svg>
    }>
      <Playback clock={clock} label="放手落下" />
      <SimRange label="落下距離" unit="公尺" min={0} max={startHeight} step={0.5} value={distance}
        onChange={(d) => clock.seek(4 * Math.sqrt(d / 5))} valueText={`落下 ${distance} 公尺，${readout}`} />
      <div className="lp-slider-scale" aria-hidden="true"><span>剛放手</span><span>剛碰地前</span></div>
      <div className="sim-note">{!clock.reduced && '以 ¼ 倍速播放。'}拖動滑桿，停在不同高度比較三條能量計。</div>
    </Lab>
  );
}
