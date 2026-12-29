import { useState } from 'react';
import { SimRange } from './SimRange';

function Beaker({ x, label, mass, temp, color }: {
  x: number; label: string; mass: number; temp: number; color: string;
}): React.JSX.Element {
  const height = mass / 5;
  return (
    <g transform={`translate(${x} 0)`} textAnchor="middle" fontWeight="700">
      <text y="20" fontSize="16" fill="currentColor">{label}</text>
      <text y="48" fontSize="22" fill={color}>{temp}°C</text>
      <rect x="-34" y={161 - height} width="68" height={height} fill={color} opacity="0.2" />
      <path d={`M-34 ${161 - height}h68`} stroke={color} strokeWidth="2.5" />
      <path d="M-35 55V162H35V55 M-35 81h10 M-35 101h10 M-35 121h10 M-35 141h10" fill="none" stroke="currentColor" strokeWidth="2" />
      <text y="184" fontSize="15" fill="currentColor">{mass} 公克</text>
    </g>
  );
}

export function MixWaterSim(): React.JSX.Element {
  const [hotMass, setHotMass] = useState(100);
  const coldMass = 100;
  const cold = 20;
  const hot = 80;
  const totalMass = hotMass + coldMass;
  const final = (coldMass * cold + hotMass * hot) / totalMass;
  const change = `冷水升 ${final - cold}°C，熱水降 ${hot - final}°C`;
  const result = `混合後 ${totalMass} 公克，${final}°C，${change}`;

  return (
    <div className="sim-panel">
      <svg viewBox="0 0 320 193" role="img" aria-label={`冷水 ${coldMass} 公克，${cold}°C。熱水 ${hotMass} 公克，${hot}°C。${result}`}>
        <Beaker x={43} label="冷水" mass={coldMass} temp={cold} color="var(--info)" />
        <Beaker x={158} label="熱水" mass={hotMass} temp={hot} color="var(--wrong)" />
        <Beaker x={276} label="混合後" mass={totalMass} temp={final} color="var(--primary-text)" />
        <path d="M93 111h15 M100.5 103.5v15 M209 111h16l-6-6 M225 111l-6 6" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
      <div className="sim-reading">{change}</div>
      <SimRange label="熱水質量" unit="公克" min={100} max={400} step={100} value={hotMass}
        onChange={setHotMass} valueText={`${hotMass} 公克，${result}`} />
      <div className="lp-slider-scale" aria-hidden="true"><span>100 公克</span><span>400 公克</span></div>
    </div>
  );
}
