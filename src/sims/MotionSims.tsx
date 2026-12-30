import { useState } from 'react';
import { Lab, Playback, usePlayback } from './Lab';
import { SimRange } from './SimRange';

export function NetForceSim() {
  const [left, setLeft] = useState(10);
  const [right, setRight] = useState(20);
  const clock = usePlayback(2);
  const net = right - left;
  const a = net / 10;
  const distance = a * clock.time ** 2 / 2;
  const x = 160 + distance * 18;
  const direction = net > 0 ? '向右' : '向左';
  const result = net === 0 ? '合力 0 N，車保持靜止' :
    `合力${direction} ${Math.abs(net)} N，加速度${direction} ${Math.abs(a)} 公尺/秒²`;
  return (
    <Lab title="合力推車" reading={result} scene={
      <svg className="lab-figure" viewBox="0 0 320 200" role="img"
        aria-label={`向左 ${left} N，向右 ${right} N，${result}。位移 ${distance.toFixed(2)} 公尺`}>
        <text x="80" y="20" fill="#ffbe75">向左 {left} N</text>
        <text x="240" y="20" fill="#65e7ff">向右 {right} N</text>
        {[left, right].map((force, i) => force > 0 && (
          <g key={i} transform={`translate(160 42) scale(${i ? 1 : -1} 1)`} color={i ? '#65e7ff' : '#ffbe75'}>
            <path d={`M0 0H${4 * force - 8}`} stroke="currentColor" strokeWidth="6"/>
            <path d={`M${4 * force} 0l-12 -9v18Z`} fill="currentColor"/>
          </g>
        ))}
        <path d="M160 32v116" stroke="#a2b5d9" strokeDasharray="4 5"/>
        <path d="M14 126H306" stroke="#a2b5d9" strokeWidth="2"/>
        {[-6, -3, 0, 3, 6].map(m => <g key={m} transform={`translate(${160 + m * 18} 126)`}>
          <path d="M0 0v7" stroke="#a2b5d9"/><text y="25" fontSize="12">{m} 公尺</text>
        </g>)}
        <g transform={`translate(${x} 106)`}>
          <rect x="-36" y="-34" width="72" height="38" rx="10" fill="#6557ef" stroke="#b7cbff" strokeWidth="2"/>
          <text y="-10" fontSize="14">10 公斤</text>
          {[-22,22].map(cx => <g key={cx} transform={`translate(${cx} 10) rotate(${distance * 18 * 18 / Math.PI})`}>
            <circle r="9" fill="#18213f" stroke="#91e8ff" strokeWidth="2"/>
            <path d="M-6 0H6M0 -6V6" stroke="white" strokeWidth="2"/>
          </g>)}
          <path d="M-5 5h10l-5 9Z" fill="#ffdb83"/>
        </g>
        <text x="160" y="185" fontSize="14">{clock.time.toFixed(1)} 秒　位移 {Number(distance.toFixed(2))} 公尺</text>
      </svg>
    }>
      <Playback clock={clock} label="推車 2 秒" />
      <SimRange label="向左推力" unit="N" min={0} max={30} step={5} value={left} onChange={v => { clock.seek(0); setLeft(v); }}/>
      <SimRange label="向右推力" unit="N" min={0} max={30} step={5} value={right} onChange={v => { clock.seek(0); setRight(v); }}/>
      <div className="sim-note">水平軌道沒有摩擦，往右為正。試試讓兩邊一樣用力，再讓左邊的力更大。</div>
    </Lab>
  );
}

// 兩個參考系用相同的光速和鏡距。光走完一拍後停格，讓兩段路徑可以直接比較。
function ClockPath({ beta, elapsed, label }: { beta: number; elapsed: number; label: string }) {
  const ratio = 1 / Math.sqrt(1 - beta ** 2);
  const fraction = Math.min(1, elapsed / ratio);
  const span = 140 * beta * ratio;
  const start = (320 - span) / 2;
  const x = start + span * fraction;
  const y = 109 - 140 * Math.min(fraction, 1 - fraction);
  const d = `M${start} 109L160 39L${start + span} 109`;
  return <>
    <text x="14" y="18" textAnchor="start" fontSize="14">{label}</text>
    <text x="306" y="18" textAnchor="end" fontSize="14" fill="#75efcf">{Math.min(elapsed, ratio).toFixed(2)} 秒</text>
    <path d={d} stroke="#94a7da" strokeDasharray="4 4" fill="none" />
    <path d={d} stroke="#ffce70" fill="none" pathLength="1" strokeDasharray={`${fraction} 1`} strokeWidth="3" />
    <g transform={`translate(${x} 0)`}>
      <path d="M-26 35H26M-26 113H26" stroke="#79defc" strokeWidth="6" strokeLinecap="round"/>
      <path d="M-20 35H18M-20 113H18" stroke="#fff" strokeWidth="2"/>
      <circle cy={y} r="5" className="lab-glow" color="#ffcb52" fill="#fff8bd"/>
    </g>
  </>;
}

export function LightClockSim() {
  const [beta, setBeta] = useState(0.5);
  const ratio = 1 / Math.sqrt(1 - beta ** 2);
  const clock = usePlayback(2 * ratio);
  const result = `船內一拍 1 秒，地球量到約 ${Number(ratio.toFixed(2))} 秒`;
  return <Lab title="光鐘的一拍" reading={result} scene={
    <svg className="lab-figure" viewBox="0 0 320 257" role="img" aria-label={`船速是光速的 ${beta} 倍，${result}`}>
      <ClockPath beta={0} elapsed={clock.time / 2} label="船內觀察"/>
      <path d="M12 128H308" stroke="#ffffff40"/>
      <g transform="translate(0 137)"><ClockPath beta={beta} elapsed={clock.time / 2} label="地球觀察"/></g>
    </svg>
  }>
    <Playback clock={clock} label="播放一拍" />
    <div className="sim-note">船速占光速的比例</div>
    <div className="sim-options" role="group" aria-label="船速占光速的比例">
      {[0, .5, .6, .8].map(v => <button type="button" key={v} aria-pressed={beta === v}
        onClick={() => { clock.seek(0); setBeta(v); }}>{v * 100}%</button>)}
    </div>
    <div className="sim-note">兩幅圖都以慢動作顯示同一拍，完成後各自停格。兩邊量到的光速相同，路徑越長，所需的時間越久。</div>
  </Lab>;
}
