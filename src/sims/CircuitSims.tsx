import { Lab } from './Lab';
import { useState } from 'react';
import { SimRange } from './SimRange';

function Switch({ x, y, closed, toggle }: { x: number; y: number; closed: boolean; toggle: () => void }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth="3" onClick={toggle} style={{cursor:'pointer'}}>
      <rect x="-6" y="-26" width="48" height="46" fill="transparent" />
      <path d="M0 0H36" className="switch-arm" style={{transform: closed ? 'rotate(0)' : 'rotate(-30deg)'}} stroke="#ffca62" strokeWidth="5" strokeLinecap="round" />
      <circle r="4" /><circle cx="36" r="4" />
    </g>
  );
}

function Battery({ voltage }: { voltage: number }) {
  return (
    <g>
      <rect x="123" y="136" width="74" height="48" rx="10" fill="#ffffff0b" />
      <path d="M151 140v40 M169 150v20" stroke="#ffc668" strokeWidth="4" />
      <text x="132" y="149">+</text><text x="188" y="149">−</text>
      <text x="160" y="199">{voltage} V</text>
    </g>
  );
}

function Resistor({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-39" y="-16" width="78" height="32" rx="8" stroke="#aaa3ff" strokeWidth="2" fill="#373478" />
      <text y="6">{label}</text>
    </g>
  );
}

// 線上的光點標示約定電流方向，由正端經外電路回到負端。動畫快慢只做相對比較。
function Wire({ d, amps }: { d: string; amps: number }) {
  return <g fill="none" strokeLinecap="round">
    <path d={d} stroke={amps ? '#238a9e' : '#8397be'} strokeWidth={amps ? 5 : 2.5} />
    {amps > 0 && <path d={d} className="lab-flow" stroke="#92fff1" strokeWidth="3.5"
      strokeDasharray="3 21" style={{animationDuration: `${.6 / amps}s`}} />}
  </g>;
}

export function OhmSim() {
  const [volts, setVolts] = useState(6);
  const [ohms, setOhms] = useState(6);
  const [closed, setClosed] = useState(false);
  const amps = closed ? Number((volts / ohms).toFixed(2)) : 0;
  const result = closed ? `${volts} V ÷ ${ohms} Ω ${amps === volts / ohms ? '=' : '≈'} ${amps} A` : '回路斷開，電流 0 A';
  return (
    <Lab title="電流儀表台" reading={result} looping={closed} scene={
      <svg className="lab-figure" viewBox="0 0 320 208" role="img" aria-label={`電流表，${result}`}>
        <Wire d="M151 160H25V104H80 M116 104H295V160H169" amps={amps} />
        <Switch toggle={() => setClosed(!closed)} x={80} y={104} closed={closed} />
        <Resistor x={224} y={104} label={`${ohms} Ω`} />
        <Battery voltage={volts} />
        <g transform="translate(160 78)">
          <path d="M-52 -30 A60 60 0 0 1 52 -30" fill="none" stroke="#5177bf" strokeWidth="10" opacity=".3"/>
          <path d="M-52 -30 A60 60 0 0 1 52 -30" fill="none" stroke="var(--info)" strokeWidth="3" />
          {[0, 1, 2, 3, 4].map((a) => {
            const angle = (a - 2) * Math.PI / 6;
            return (
              <g key={a}>
                <path d="M0 -60v8" stroke="currentColor" strokeWidth="2" transform={`rotate(${30 * a - 60})`} />
                <text x={72 * Math.sin(angle)} y={6 - 70 * Math.cos(angle)}>{a}</text>
              </g>
            );
          })}
          <path d="M0 0V-49" stroke="var(--wrong)" strokeWidth="4" strokeLinecap="round" className="lab-needle" style={{transform: `rotate(${30 * amps - 60}deg)`}} />
          <circle r="5" />
          <circle cy="26" r="17" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
          <text y="32">A</text>
        </g>
      </svg>
    }>
      <button className="lab-action" type="button" onClick={() => setClosed(!closed)}>
        {closed ? '斷開開關' : '接通開關'}
      </button>
      <SimRange label="電壓" unit="V" min={3} max={12} step={3} value={volts} onChange={setVolts} />
      <SimRange label="電阻" unit="Ω" min={3} max={12} step={3} value={ohms} onChange={setOhms} />
      <div className="sim-note">點圖中的黃色開關也能切換。亮點沿電流方向移動。</div>
    </Lab>
  );
}

export function CircuitsSim() {
  const [parallel, setParallel] = useState(false);
  const [closed, setClosed] = useState(true);
  const a = parallel ? 1 : closed ? 0.5 : 0;
  const b = closed ? a : 0;
  const total = parallel ? a + b : a;
  const result = `甲 ${a} A，乙 ${b} A，總電流 ${total} A`;
  return (
    <Lab title="電路切換台" reading={result} looping={total > 0} scene={
      <svg className="lab-figure" viewBox="0 0 320 208" role="img" aria-label={`${parallel ? '並聯' : '串聯'}電路，${result}`}>
        <Wire d="M151 160H24V110 M296 110V160H169" amps={total} />
        <Battery voltage={6} />
        {parallel ? (
          <>
            <Wire d="M24 110V50H296V110" amps={a} />
            <Wire d="M24 110H197 M233 110H296" amps={b} />
            <circle cx="24" cy="110" r="5" /><circle cx="296" cy="110" r="5" />
          </>
        ) : <Wire d="M24 110V80H137 M173 80H296V110" amps={a} />}
        <Switch toggle={() => setClosed(!closed)} x={parallel ? 197 : 137} y={parallel ? 110 : 80} closed={closed} />
        <Resistor x={parallel ? 134 : 82} y={parallel ? 50 : 80} label="甲 6 Ω" />
        <Resistor x={parallel ? 134 : 235} y={parallel ? 110 : 80} label="乙 6 Ω" />
        <text x={parallel ? 134 : 82} y={parallel ? 24 : 53}>{a} A</text>
        <text x={parallel ? 67 : 235} y={parallel ? 100 : 53}>{b} A</text>
      </svg>
    }>
      <div className="sim-options" role="group" aria-label="電路接法">
        <button type="button" aria-pressed={!parallel} onClick={() => setParallel(false)}>串聯</button>
        <button type="button" aria-pressed={parallel} onClick={() => setParallel(true)}>並聯</button>
      </div>
      <button type="button" className="lab-action" onClick={() => setClosed(!closed)}>
        {closed ? '切斷乙的線路' : '接回乙的線路'}
      </button>
      <div className="sim-note">點圖中的黃色開關也能切換。亮點沿電流方向移動。</div>
    </Lab>
  );
}
