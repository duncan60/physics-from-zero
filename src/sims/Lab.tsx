import { useReducedMotion } from '../components/useReducedMotion';
import { useEffect, useState, type ReactNode } from 'react';

interface LabProps {
  title: string;
  scene: ReactNode;
  children: ReactNode;
  reading?: string;
  looping?: boolean;
  paused?: boolean;
  streaming?: boolean;
  onToggle?: () => void;
  label?: string;
}

/** 把動畫留在觀察窗內，調整參數時控制項的位置不變。 */
export function Lab({ title, scene, reading, children, looping, paused, streaming, onToggle, label }: LabProps) {
  const [frozen, setFrozen] = useState(false);
  const stopped = paused ?? frozen;
  const motionLabel = stopped ? '播放動畫' : '暫停動畫';
  return (
    <div className="lab" role={label ? 'group' : undefined} aria-label={label}>
      <div className="lab-screen" data-frozen={stopped}>
        <div className="lab-heading">
          <span className="lab-signal" aria-hidden="true"><i/><i/><i/><i/><i/></span>
          {title}
          {looping && (
            <button type="button" className="lab-freeze" aria-label={motionLabel} title={motionLabel}
              onClick={onToggle ?? (() => setFrozen(!frozen))}>
              <span className={stopped ? 'lab-play' : 'lab-pause'} aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="lab-scene">{scene}</div>
        {reading && <div className="lab-reading" role="status" aria-live={streaming ? "off" : "polite"} aria-label="實驗結果">{reading}</div>}
      </div>
      <div className="lab-controls">{children}</div>
    </div>
  );
}

// 時鐘和畫面共用同一個進度。手動定位會暫停，切到背景時不補播整段。
export function usePlayback(duration: number, initial = 0) {
  const reduced = useReducedMotion();
  const [time, setTime] = useState(initial);
  const [playing, setPlaying] = useState(false);
  const done = time >= duration;
  useEffect(() => {
    if (!playing || done) return;
    if (reduced) {
      setPlaying(false);
      return;
    }
    let frame: number;
    let previous: number | undefined;
    const tick = (now: number) => {
      const delta = previous === undefined ? 0 : Math.min(80, now - previous);
      previous = now;
      setTime((t) => Math.min(duration, t + delta / 1000));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, duration, done, reduced]);
  const seek = (seconds: number) => {
    setPlaying(false);
    setTime(seconds);
  };
  const toggle = () => {
    if (reduced) {
      seek(done ? 0 : duration);
      return;
    }
    if (done) setTime(0);
    setPlaying(done || !playing);
  };
  return { time, reduced, playing: playing && !done, done, seek, toggle };
}

export function Playback({ clock, label }: { clock: ReturnType<typeof usePlayback>; label: string }) {
  let action = label;
  if (clock.reduced) action = clock.done ? '回到開始' : '查看終點';
  else if (clock.playing) action = '暫停';
  else if (clock.done) action = '再播一次';
  return (
    <div className="lab-playback">
      <button type="button" className="lab-action" onClick={clock.toggle}>
        <span aria-hidden="true" className={clock.playing ? 'lab-pause' : 'lab-play'} />
        {action}
      </button>
      {(!clock.reduced || !clock.done) && <button type="button" className="lab-reset" title="回到起點" aria-label="回到起點" onClick={() => clock.seek(0)}>
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 11a8 8 0 1 1 2 6M4 5v6h6"/>
        </svg>
      </button>}
    </div>
  );
}
