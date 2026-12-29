import { useId } from 'react';

/** 隨答題狀態改變表情，純裝飾，文字回饋一律保留。 */
export function OrbitBuddy({ mood = 'wave' }: { mood?: 'wave' | 'think' | 'cheer' | 'ready' }): React.JSX.Element {
  const id = useId();
  const cheer = mood === 'cheer';
  return (
    <svg className={`buddy buddy--${mood}`} viewBox="0 0 152 158" width="110" height="115" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1=".35" x2=".62" y2="1">
          <stop stopColor="#fff"/><stop offset=".5" stopColor="#e9efff"/><stop offset="1" stopColor="#a1a9f6"/>
        </linearGradient>
        <linearGradient id={id+'-glass'} x1=".3" x2=".65" y2="1">
          <stop stopColor="#5962b1"/><stop offset=".54" stopColor="#202653"/><stop offset="1" stopColor="#373277"/>
        </linearGradient>
      </defs>
      <g stroke="#5148be" strokeWidth="3.5" strokeLinejoin="round">
        <g fill={`url(#${id})`}>
          <path d="M48 117q-20 12 -5 22t21 -16M90 126q5 23 19 16t-3 -23"/>
          <g className="buddy-arm">
            <path d="M98 87c20 -4 27 -14 32 -9c13 8 0 35 -23 35Z"/>
            <path d="M117 84l9 22" stroke="#7663f6" strokeWidth="6"/>
          </g>
          <path d="M53 87c-42 -18 -45 27 -7 26Z"/>
          <path d="M51 86C27 145 120 151 102 86Z"/>
          <path d="M75 27V12" strokeWidth="5"/>
          <circle cx="75" cy="10" r="7" fill="#ffc542"/>
          <path d="M26 48q-21 0 -12 27q3 9 16 6M124 48q21 0 12 27q-3 9 -16 6" fill="#816cff"/>
          <rect x="22" y="23" width="106" height="76" rx="33"/>
          <rect x="32" y="36" width="86" height="52" rx="25" fill={`url(#${id}-glass)`} stroke="#8189d7"/>
        </g>
        <path fill="#ffbf34" stroke="#fb8b24" strokeWidth="2" d="M78 103l-11 12h7l-2 9 12-13h-8z" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M43 53q4-8 12-8" stroke="white" strokeOpacity=".55" strokeWidth="4"/>
        <g stroke="#7ffeff" className="buddy-eyes">
          <path d={cheer ? 'M47 62q6-14 13 0M89 62q6-14 13 0' : 'M55 56v8M95 56v8'} strokeWidth="6"/>
          <path d={mood === 'think' ? 'M71 72q4 -2 8 0' : 'M69 70q6 8 12 0'} strokeWidth="3.5"/>
        </g>
        <path stroke="#ff929b" strokeWidth="4" d="M46 71h7m44 0h7"/>
      </g>
    </svg>
  );
}
