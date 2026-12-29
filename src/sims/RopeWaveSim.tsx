import { Lab, Playback, usePlayback } from './Lab';
import { useState } from 'react';
import { SimRange } from './SimRange';

// 水平 4 公尺，波速固定 1 公尺/秒。垂直方向用公分，放大顯示振幅。
export function RopeWaveSim(): React.JSX.Element {
  const clock = usePlayback(4);
  const time = Number(clock.time.toFixed(2));
  const [amplitude, setAmplitude] = useState(3);
  const [length, setLength] = useState(2);
  const displacement = (x: number) => amplitude * Math.cos(2 * Math.PI * (x - time) / length);
  const points = Array.from({ length: 281 }, (_, i) => `${20 + i},${78 - 12 * displacement(i / 70)}`);
  const offset = displacement(2);
  const position = Math.abs(offset) < 0.001 ? '在中線上' : `在中線${offset > 0 ? '上' : '下'}方 ${Number(Math.abs(offset).toFixed(2))} 公分`;
  const readout = `紅點在 2 公尺處，${position}`;

  return (
    <Lab title="繩波追蹤器" reading={readout} streaming={clock.playing} scene={
      <svg viewBox="0 0 320 172" role="img" aria-label={`波往右傳，波長 ${length} 公尺，振幅 ${amplitude} 公分。${readout}`}>
        <text x="20" y="16" fontSize="14" fill="var(--text-muted)">波往右傳，每秒 1 公尺</text>
        <path d="M212 11H297 M290 5l7 6-7 6" stroke="var(--primary-text)" strokeWidth="2" fill="none" />
        {[0, 1, 2, 3, 4].map((x) => (
          <g key={x} transform={`translate(${20 + 70 * x} 0)`}>
            <path d="M0 24V139" stroke={x === 2 ? 'var(--border-strong)' : 'var(--border)'} strokeDasharray="4 4" />
            <text y="158" fontSize="15" textAnchor="middle" fill="currentColor">{x} m</text>
          </g>
        ))}
        <path d="M20 78H300" stroke="var(--border-strong)" strokeWidth="1.5" />
        <polygon points={`20,78 ${points.join(' ')} 300,78`} fill="#4ae1ff" opacity=".1"/>
        <polyline color="#339dff" className="lab-glow" points={points.join(' ')} stroke="var(--info)" strokeWidth="3.5" strokeLinejoin="round" fill="none" />
        <path d={`M160 ${78 - 12 * amplitude}v${24 * amplitude}`} stroke="#ffa8b6" strokeWidth="2" strokeDasharray="2 4" />
        <circle cx="160" cy={78 - 12 * offset} r="7.5" fill="var(--sim-danger)" stroke="#ffe9ee" strokeWidth="2" />
      </svg>
    }>
      <Playback clock={clock} label="播放繩波" />
      <SimRange label="時間" unit="秒" value={time} min={0} max={4} step={0.1} onChange={clock.seek} valueText={`${time} 秒，${readout}`} />
      <SimRange label="振幅" unit="公分" value={amplitude} min={1} max={4} step={1} onChange={setAmplitude} />
      <div className="sim-options" role="group" aria-label="波長">
        {[1, 2, 4].map((n) => (
          <button key={n} type="button" aria-pressed={length === n} onClick={() => setLength(n)}>{n} 公尺</button>
        ))}
      </div>
      <div className="sim-note">波長 {length} 公尺，圖中共有 {4 / length} 個波長</div>
    </Lab>
  );
}
