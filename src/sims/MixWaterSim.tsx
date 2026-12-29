import { Lab, usePlayback } from './Lab';
import { useState } from 'react';
import { SimRange } from './SimRange';

function Beaker({ x, label, mass, temp, color, level }: {
  x: number; label: string; mass: number; temp: number; color: string; level: number;
}): React.JSX.Element {
  const height = mass * level / 5;
  return (
    <g transform={`translate(${x} 0)`} textAnchor="middle" fontWeight="700">
      <text y="20" fontSize="16" fill="currentColor">{label}</text>
      <text y="48" fontSize="22" fill={color}>{temp}°C</text>
      <rect x="-34" y="58" width="68" height="104" rx="6" fill="#bbdcff" opacity=".08" />
      <rect className="water-level" x="-34" y={161 - height} width="68" height={height} fill={color} opacity=".5" />
      <path d="M-27 62v91" stroke="#fff" strokeWidth="4" opacity=".18"/>
      {height > 1 && <ellipse className="water-level" cy={161-height} rx="34" ry="4" fill={color}/>}
      <path d="M-35 55V162H35V55 M-35 81h10 M-35 101h10 M-35 121h10 M-35 141h10" fill="none" stroke="currentColor" strokeWidth="2" />
      <text y="184" fontSize="15" fill="currentColor">{Math.round(mass * level)} 公克</text>
    </g>
  );
}

export function MixWaterSim(): React.JSX.Element {
  const clock = usePlayback(1.6);
  const fraction = clock.playing ? clock.time / 1.6 : 1;
  const [hotMass, setHotMass] = useState(100);
  const coldMass = 100;
  const cold = 20;
  const hot = 80;
  const totalMass = hotMass + coldMass;
  const final = (coldMass * cold + hotMass * hot) / totalMass;
  const change = `冷水升 ${final - cold}°C，熱水降 ${hot - final}°C`;
  const result = `混合後 ${totalMass} 公克，${final}°C，${change}`;

  return (
    <Lab title="冷熱調配台" reading={change} scene={
      <svg className={clock.playing ? 'mixing' : undefined} viewBox="0 0 320 193" role="img" aria-label={`冷水 ${coldMass} 公克，${cold}°C。熱水 ${hotMass} 公克，${hot}°C。${result}`}>
        {clock.playing && <g fill="none" strokeWidth="3" strokeDasharray="4 8" className="lab-flow">
          <path d="M189 61Q230 41 260 83" stroke="#ffae68"/>
          <path d="M77 80C125 45 216 48 254 86" stroke="#60daff"/>
        </g>}
        <Beaker x={43} level={clock.playing ? 1 - fraction : 1} label="冷水" mass={coldMass} temp={cold} color="var(--info)" />
        <Beaker x={158} level={clock.playing ? 1 - fraction : 1} label="熱水" mass={hotMass} temp={hot} color="var(--wrong)" />
        <Beaker x={276} level={fraction} label="混合後" mass={totalMass} temp={final} color={`hsl(${315 + (final - 50) * 3} 95% 78%)`} />
        <path d="M93 111h15 M100.5 103.5v15 M209 111h16l-6-6 M225 111l-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    }>
      {!clock.reduced && <button type="button" className="lab-action" disabled={clock.playing} onClick={clock.toggle}>
        {clock.playing ? '混合中…' : '播放混合過程'}
      </button>}
      <SimRange label="熱水質量" unit="公克" min={100} max={400} step={100} value={hotMass}
        onChange={(m) => { clock.seek(0); setHotMass(m); }} valueText={`${hotMass} 公克，${result}`} />
      <div className="lp-slider-scale" aria-hidden="true"><span>100 公克</span><span>400 公克</span></div>
      <div className="sim-note">左邊兩杯是原來的水量，右邊是混合後的總量。試試讓熱水的質量變成冷水的兩倍。</div>
    </Lab>
  );
}
