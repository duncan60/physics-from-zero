import { Lab } from './Lab';
import { useRef, useState } from 'react';
import { useSound, useSoundEnabled } from '../components/SoundContext';
import { samples } from '../lib/sound';

const options = [
  { id: 'reference', label: '甲', description: '先記住甲的音高和起伏大小。' },
  { id: 'higher', label: '乙', description: '和甲相比，振幅相同，頻率加倍，音調較高。' },
  { id: 'louder', label: '丙', description: '和甲相比，頻率相同，振幅加倍，音調相同，通常聽起來較響。' },
] as const;

// 畫單音穩定振動的 8 毫秒，試聽另外加短暫淡入淡出，避免爆音。
function WaveTrace({ sample, selected, pulse }: { sample: typeof options[number]; selected: boolean; pulse: number }): React.JSX.Element {
  const { freq, peak } = samples[sample.id];
  const cycles = freq * 0.008;
  const amplitude = peak / samples.reference.peak;
  const points = Array.from({ length: 241 }, (_, x) => `${70 + x},${42 - 16 * amplitude * Math.sin(2 * Math.PI * cycles * x / 240)}`);
  return (
    <svg viewBox="0 0 320 84" role="img" aria-label={`${sample.label}，${freq} Hz，8 毫秒內振動 ${cycles} 次，振幅是甲的 ${amplitude} 倍`}>
      <text x="30" y="36" fontSize="18" textAnchor="middle" fill="currentColor" fontWeight="700">{sample.label}</text>
      <text x="30" y="58" fontSize="15" textAnchor="middle" fill="currentColor">{freq} Hz</text>
      <rect x="64" width="252" height="84" rx="8" fill={selected ? "#30427a" : "#0c1738"} stroke={selected ? "#9287ff" : "#ffffff29"} />
      <path d="M70 42H310 M190 4V80" stroke="var(--border-strong)" strokeDasharray="3 3" />
      {selected && <path key={pulse} className="sound-cursor" d="M71 6V78" stroke="#ffda7e" strokeWidth="2"/>}
      <polyline points={points.join(' ')} fill="none" stroke={sample.id === 'reference' ? 'var(--info)' : 'var(--primary-text)'} strokeWidth="3" />
    </svg>
  );
}

export function SoundWavesSim(): React.JSX.Element {
  const [current, setCurrent] = useState<typeof options[number]>(options[1]);
  const [pulse, setPulse] = useState(0);
  const play = useSound();
  const enabled = useSoundEnabled();
  const readyAt = useRef(0);

  function listen(): void {
    const now = performance.now();
    if (now < readyAt.current) return;
    readyAt.current = now + 500;
    setPulse((n) => n + 1);
    play(current.id);
  }

  return (
    <Lab title="聲波示波器" reading={current.description} scene={
      <div className="sound-scene">
        {options.map((sample) => <WaveTrace key={sample.id} sample={sample} selected={sample === current} pulse={pulse} />)}
      </div>
    }>
      <div className="sim-note">聲壓隨時間變化，橫向全長 8 毫秒</div>
      <div className="sim-options" role="group" aria-label="選擇單音">
        {options.map((option) => (
          <button key={option.id} type="button" aria-pressed={current.id === option.id} onClick={() => setCurrent(option)}>
            {option.label}
          </button>
        ))}
      </div>
      <button type="button" className="lab-action" disabled={!enabled} onClick={listen}>
        試聽{current.label}（{samples[current.id].freq} Hz）
      </button>
      {!enabled && <div className="sim-note">音效已關閉。可以從頁首開啟，也能直接看圖比較。</div>}
    </Lab>
  );
}
