import { useState } from 'react';
import { SimRange } from './SimRange';

function Switch({ x, y, closed }: { x: number; y: number; closed: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} strokeWidth="3">
      <path d={closed ? 'M0 0H36' : 'M0 0L32 -19'} stroke="currentColor" />
      <circle r="4" /><circle cx="36" r="4" />
    </g>
  );
}

function Battery({ voltage }: { voltage: number }) {
  return (
    <g>
      <path d="M151 140v40 M169 150v20" stroke="currentColor" strokeWidth="4" />
      <text x="132" y="149">+</text><text x="188" y="149">−</text>
      <text x="160" y="199">{voltage} V</text>
    </g>
  );
}

function Resistor({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="-39" y="-16" width="78" height="32" rx="3" stroke="currentColor" strokeWidth="2.5" fill="var(--surface)" />
      <text y="6">{label}</text>
    </g>
  );
}

function Wire({ d, active }: { d: string; active: boolean }) {
  return <path d={d} fill="none" stroke={active ? 'var(--primary-text)' : 'var(--border-strong)'} strokeWidth={active ? 4 : 2} />;
}

export function OhmSim() {
  const [volts, setVolts] = useState(6);
  const [ohms, setOhms] = useState(6);
  const [closed, setClosed] = useState(false);
  const amps = closed ? Number((volts / ohms).toFixed(2)) : 0;
  const result = closed ? `${volts} V ÷ ${ohms} Ω ${amps === volts / ohms ? '=' : '≈'} ${amps} A` : '回路斷開，電流 0 A';
  return (
    <div className="sim-panel">
      <svg className="lab-figure" viewBox="0 0 320 208" role="img" aria-label={`電流表，${result}`}>
        <Wire d="M151 160H25V104H80 M116 104H295V160H169" active={closed} />
        <Switch x={80} y={104} closed={closed} />
        <Resistor x={224} y={104} label={`${ohms} Ω`} />
        <Battery voltage={volts} />
        <g transform="translate(160 78)">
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
          <path d="M0 0V-49" stroke="var(--wrong)" strokeWidth="4" strokeLinecap="round" transform={`rotate(${30 * amps - 60})`} />
          <circle r="5" />
          <circle cy="26" r="17" fill="var(--surface)" stroke="currentColor" strokeWidth="2" />
          <text y="32">A</text>
        </g>
      </svg>
      <div className="sim-reading" role="status" aria-label="實驗結果">{result}</div>
      <button className="lp-button lp-button--secondary" type="button" onClick={() => setClosed(!closed)}>
        {closed ? '斷開開關' : '接通開關'}
      </button>
      <SimRange label="電壓" unit="V" min={3} max={12} step={3} value={volts} onChange={setVolts} />
      <SimRange label="電阻" unit="Ω" min={3} max={12} step={3} value={ohms} onChange={setOhms} />
    </div>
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
    <div className="sim-panel">
      <div className="sim-options" role="group" aria-label="電路接法">
        <button type="button" aria-pressed={!parallel} onClick={() => setParallel(false)}>串聯</button>
        <button type="button" aria-pressed={parallel} onClick={() => setParallel(true)}>並聯</button>
      </div>
      <svg className="lab-figure" viewBox="0 0 320 208" role="img" aria-label={`${parallel ? '並聯' : '串聯'}電路，${result}`}>
        <Wire d="M151 160H24V110 M169 160H296V110" active={total > 0} />
        <Battery voltage={6} />
        {parallel ? (
          <>
            <Wire d="M24 110V50H296V110" active />
            <Wire d="M24 110H197 M233 110H296" active={closed} />
            <circle cx="24" cy="110" r="5" /><circle cx="296" cy="110" r="5" />
          </>
        ) : <Wire d="M24 110V80H137 M173 80H296V110" active={closed} />}
        <Switch x={parallel ? 197 : 137} y={parallel ? 110 : 80} closed={closed} />
        <Resistor x={parallel ? 134 : 82} y={parallel ? 50 : 80} label="甲 6 Ω" />
        <Resistor x={parallel ? 134 : 235} y={parallel ? 110 : 80} label="乙 6 Ω" />
        <text x={parallel ? 134 : 82} y={parallel ? 24 : 53}>{a} A</text>
        <text x={parallel ? 67 : 235} y={parallel ? 100 : 53}>{b} A</text>
      </svg>
      <div className="sim-reading" role="status" aria-label="實驗結果">{result}</div>
      <button type="button" className="lp-button lp-button--secondary" onClick={() => setClosed(!closed)}>
        {closed ? '切斷乙的線路' : '接回乙的線路'}
      </button>
    </div>
  );
}
