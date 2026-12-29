import { useState } from 'react';
import { SimRange } from './SimRange';

export function PhotonsSim() {
  const [energy, setEnergy] = useState(2);
  const [count, setCount] = useState(3);
  const work = 3;
  const kinetic = energy - work;
  const result = kinetic < 0 ? '低於門檻，沒有電子逸出'
    : kinetic === 0 ? '剛好達到門檻，最大動能 0 eV' : `電子最大動能 ${kinetic} eV`;
  return (
    <div className="sim-panel">
      <svg className="lab-figure" viewBox="0 0 320 220" role="img" aria-label={`每秒 ${count} 顆光子，每顆 ${energy} eV，${result}`}>
        <text x="65" y="22" fill="var(--info)">入射光子</text>
        <text x="252" y="22" fill="var(--primary-text)">光電子</text>
        <rect x="132" y="35" width="56" height="138" rx="6" fill="var(--surface-2)" stroke="var(--border-strong)" />
        <text x="160" y="93">金屬</text>
        <text x="160" y="120">3 eV</text>
        {Array.from({ length: count }, (_, i) => {
          const y = 104 + (i - (count - 1) / 2) * 27;
          const wave = Array.from({ length: 101 }, (_, x) => `${x + 15},${y - 7 * Math.sin(2 * Math.PI * energy * x / 100)}`);
          return <g key={i}>
            <polyline points={wave.join(' ')} fill="none" stroke="var(--info)" strokeWidth="2.5" />
            <path d={`M115 ${y - 5}l11 5-11 5Z`} fill="var(--info)" />
          </g>;
        })}
        {kinetic >= 0 && (
          <g transform={`translate(${200 + 32 * kinetic} 104)`} fill="var(--primary-text)">
            <circle r="10" />
            <path d="M-5 0H5" stroke="var(--surface)" strokeWidth="2" />
          </g>
        )}
        <rect x="10" y="189" width="300" height="16" rx="4" fill="var(--surface-2)" />
        <rect x="10" y="189" width={50 * Math.min(energy, work)} height="16" fill="var(--info)" />
        {kinetic > 0 && <rect x="160" y="189" width={50 * kinetic} height="16" fill="var(--primary-text)" />}
        <path d="M160 180V214" stroke="currentColor" strokeWidth="3" />
      </svg>
      <div className="sim-note">橫條代表單顆光子的能量，超過刻線的部分可轉成動能。右側只示意一顆電子。</div>
      <div className="sim-reading" role="status" aria-label="實驗結果">{result}</div>
      <SimRange label="每秒入射光子數" unit="顆" min={1} max={5} step={1} value={count} onChange={setCount} />
      <SimRange label="單顆光子能量" unit="eV" min={1} max={6} step={1} value={energy} onChange={setEnergy} />
    </div>
  );
}

// 先抽出每一顆核的存活機率分位。移動滑桿時沿用同一批樣本，回到先前時刻會得到相同結果。
function sampleNuclei() {
  return Array.from({ length: 64 }, () => Math.random());
}

export function HalfLifeSim() {
  const [years, setYears] = useState(10);
  const [sample, setSample] = useState(sampleNuclei);
  const probability = 0.5 ** (years / 10);
  const remaining = sample.filter((u) => u < probability).length;
  const expected = sample.length * probability;
  const result = `平均剩下 ${expected} 個，這次剩下 ${remaining} 個`;
  return (
    <div className="sim-panel">
      <svg className="lab-figure" viewBox="0 0 320 218" role="img" aria-label={`起初 64 個核，經過 ${years} 年，${result}`}>
        <text x="80" y="24">預測平均</text>
        <text x="240" y="24">模擬樣本</text>
        {[false, true].map((random) => (
          <g key={String(random)} transform={`translate(${random ? 177 : 17} 47)`}>
            {sample.map((u, i) => {
              const left = random ? u < probability : i < expected;
              return <circle key={i} cx={i % 8 * 18} cy={Math.floor(i / 8) * 18} r={left ? 7 : 5}
                fill={left ? random ? 'var(--primary-text)' : 'var(--info)' : 'none'}
                stroke={left ? 'none' : 'var(--border-strong)'} />;
            })}
            <text x="63" y="161">{random ? remaining : expected} 個</text>
          </g>
        ))}
      </svg>
      <div className="sim-note">實心代表還沒衰變，空心代表已衰變。</div>
      <div className="sim-reading" role="status" aria-label="實驗結果">{result}</div>
      <SimRange label="經過時間" unit="年" min={0} max={60} step={10} value={years} onChange={setYears} />
      <button className="lp-button lp-button--secondary" type="button" onClick={() => setSample(sampleNuclei())}>換一批原子核</button>
    </div>
  );
}
