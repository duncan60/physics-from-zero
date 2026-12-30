import { Lab, Playback, usePlayback } from './Lab';
import { useState } from 'react';
import { SimRange } from './SimRange';

export function PhotonsSim() {
  const [energy, setEnergy] = useState(2);
  const [count, setCount] = useState(3);
  const work = 3;
  const kinetic = energy - work;
  const rate = kinetic < 0 ? 0 : count;
  const result = kinetic < 0 ? '低於門檻，沒有電子逸出'
    : kinetic === 0 ? '剛好達到門檻，最大動能 0 eV' : `電子最大動能 ${kinetic} eV`;
  return (
    <Lab title="光電發射器" reading={`${result}，每秒 ${rate} 顆光電子`} looping scene={
      <svg className="lab-figure" viewBox="0 0 320 220" role="img" aria-label={`每秒 ${count} 顆光子，每顆 ${energy} eV，${result}，每秒 ${rate} 顆光電子`}>
        <text x="65" y="22" fill="var(--info)">入射光子</text>
        <text x="252" y="22" fill="var(--primary-text)">光電子</text>
        <defs>
          <linearGradient id="plate"><stop stopColor="#435b9c"/><stop offset=".7" stopColor="#304783"/><stop offset="1" stopColor="#6579aa"/></linearGradient>
        </defs>
        <rect x="132" y="35" width="56" height="138" rx="6" fill="url(#plate)" stroke="#a2c1ff"/>
        <path d="M136 41V167" stroke="#b4f8ff" strokeWidth="2" />
        <path d="M183 41V167" stroke={kinetic >= 0 ? '#5ff1c4' : '#9caace'} strokeWidth="2" />
        <text x="160" y="93">金屬</text>
        <text x="160" y="120">3 eV</text>
        {Array.from({ length: count }, (_, i) => {
          const y = 104 + (i - (count - 1) / 2) * 27;
          const wave = Array.from({ length: 101 }, (_, x) => `${x + 15},${y - 7 * Math.sin(2 * Math.PI * energy * x / 100)}`);
          return <g key={i}>
            <polyline points={wave.join(' ')} fill="none" stroke="var(--info)" strokeWidth="2.5" />
            <path className="lab-flow" d={`M16 ${y}h96`} stroke="#fff" strokeLinecap="round" strokeDasharray="1 23" strokeWidth="2.5" />
            <path d={`M115 ${y - 5}l11 5-11 5Z`} fill="var(--info)" />
            {kinetic >= 0 && (
              <g key={energy} className="photoelectron" transform={`translate(201 ${y})`}>
                <g className={kinetic > 0 ? 'emission' : ''} style={kinetic > 0 ? {
                  animationDuration: `${1.6 / Math.sqrt(kinetic)}s`,
                  animationDelay: `${-i * .28 / Math.sqrt(kinetic)}s`,
                } : undefined} fill="var(--primary-text)">
                  <circle r="12" className="lab-glow" color="#50edc3" opacity=".25" />
                  <circle r="9" />
                  <path d="M-5 0H5" stroke="var(--surface)" strokeWidth="2" />
                </g>
              </g>
            )}
          </g>;
        })}
        <rect x="10" y="189" width="300" height="16" rx="4" fill="var(--surface-2)" />
        <rect className="lab-meter" x="10" y="189" width={50 * Math.min(energy, work)} height="16" fill="var(--info)" />
        <rect className="lab-meter" x="160" y="189" width={50 * Math.max(0, kinetic)} height="16" fill="var(--primary-text)" />
        <path d="M160 180V214" stroke="currentColor" strokeWidth="3" />
      </svg>
    }>
      <div className="sim-note">橫條表示單顆光子的能量。這裡假設每顆達到門檻的光子都能釋出一顆電子。實際釋出的比例依材料和光的頻率而異。</div>
      <SimRange label="每秒入射光子數" unit="顆" min={1} max={5} step={1} value={count} onChange={setCount} />
      <SimRange label="單顆光子能量" unit="eV" min={1} max={6} step={1} value={energy} onChange={setEnergy} />
    </Lab>
  );
}

// 先抽出每一顆核的存活機率分位。移動滑桿時沿用同一批樣本，回到先前時刻會得到相同結果。
function sampleNuclei() {
  return Array.from({ length: 64 }, () => Math.random());
}

export function HalfLifeSim() {
  const clock = usePlayback(6, 1);
  const years = Math.floor(clock.time) * 10;
  const [sample, setSample] = useState(sampleNuclei);
  const probability = 0.5 ** (years / 10);
  const remaining = sample.filter((u) => u < probability).length;
  const expected = sample.length * probability;
  const result = `平均剩下 ${expected} 個，這次剩下 ${remaining} 個`;
  return (
    <Lab title="半衰期觀測站" reading={result} scene={
      <svg className="lab-figure" viewBox="0 0 320 218" role="img" aria-label={`起初 64 個核，經過 ${years} 年，${result}`}>
        <text x="80" y="24">預測平均</text>
        <text x="240" y="24">模擬樣本</text>
        {[false, true].map((random) => (
          <g key={String(random)} transform={`translate(${random ? 177 : 17} 47)`}>
            {sample.map((u, i) => {
              const left = random ? u < probability : i < expected;
              return <g key={i} transform={`translate(${i % 8 * 18} ${Math.floor(i / 8) * 18})`}>
                <circle r="5" fill="#172850" stroke="#7189b8" />
                <g className="nucleus" style={{transform: left ? 'scale(1)' : 'scale(0)'}}>
                  <circle r="7" fill={random ? 'var(--primary-text)' : 'var(--info)'} />
                  <circle cx="-2" cy="-2" r="2" fill="white" opacity=".7"/>
                </g>
              </g>;
            })}
            <text x="63" y="161">{random ? remaining : expected} 個</text>
          </g>
        ))}
      </svg>
    }>
      <Playback clock={clock} label="播放衰變" />
      <div className="sim-note">{!clock.reduced && '每秒播放 10 年。'}實心代表還沒衰變，空心代表已衰變。</div>
      <SimRange label="經過時間" unit="年" min={0} max={60} step={10} value={years} onChange={(y) => clock.seek(y / 10)} />
      <button className="lab-secondary" type="button" onClick={() => setSample(sampleNuclei())}>換一批原子核</button>
    </Lab>
  );
}
