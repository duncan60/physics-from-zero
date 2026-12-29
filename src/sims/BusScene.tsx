import { memo } from 'react';

// 車窗外的樓群分為遠近兩層。位置由公車的實際位移驅動，煞車時和路面一起減速。
function Skyline({ distance, far }: { distance: number; far: boolean }) {
  const offset = distance * (far ? .038 : .11) % 360;
  return <g transform={`translate(${-offset} 0)`} opacity={far ? .65 : 1}>
    <Buildings far={far}/>
  </g>;
}

const Buildings = memo(function Buildings({ far }: { far: boolean }) {
  return <>
    {[0, 360].map((x) => <g key={x} transform={`translate(${x} 0)`}>
      {Array.from({ length: 15 }, (_, i) => {
        const y = far ? 28 + i * 37 % 55 : 73 + i * 53 % 42;
        return <g key={i} transform={`translate(${i * 24} ${y})`}>
          <path d="M0 100V0H15V5H21V100" fill={far ? '#525ba7' : '#263466'} />
          <path d="M4 7v22M10 7v22M16 12v15" stroke={i % 3 ? '#89bcff' : '#ffd985'} opacity=".55" strokeWidth="3" strokeDasharray="3 4"/>
        </g>;
      })}
    </g>)}
  </>;
});

export function BusScene({ distance, braking }: { distance: number; braking: boolean }) {
  return <>
    <defs>
      <linearGradient id="sky" x2="0" y2="1"><stop stopColor="#292659"/><stop offset=".67" stopColor="#a07adb"/><stop offset="1" stopColor="#fdb4a4"/></linearGradient>
      <linearGradient id="paint" x2="0" y2="1"><stop stopColor="#e1f7ff"/><stop offset=".14" stopColor="#5be9ff"/><stop offset="1" stopColor="#517dff"/></linearGradient>
      <linearGradient id="glass" x2=".3" y2="1"><stop stopColor="#142466" stopOpacity=".45"/><stop offset="1" stopColor="#111740" stopOpacity=".95"/></linearGradient>
    </defs>
    <rect width="360" height="175" fill="url(#sky)"/>
    <path d="M10 14h1M53 27h2M120 10h2M165 21h1M206 8h1M319 19h2M337 9h1" stroke="#fff" strokeWidth="2"/>
    <circle cx="267" cy="26" r="18" fill="#fff1bf"/>
    <circle cx="267" cy="26" r="24" fill="#fff3bf" opacity=".13"/>
    <Skyline distance={distance} far/><Skyline distance={distance} far={false}/>
    <path d="M0 172H360" stroke="#a7b9ec" strokeWidth="3"/>
    <rect y="174" width="360" height="20" fill="#20294a"/>
    <path d="M0 184H360" stroke="#97a6c5" strokeWidth="3" strokeDasharray="28 32" strokeDashoffset={distance % 60}/>
    <path d="M9 141V54Q9 35 29 35H302Q332 35 340 62L352 101V140Q352 154 340 154H22Q9 154 9 141Z" fill="url(#paint)" stroke="#182658" strokeWidth="3"/>
    <path d="M28 45H300Q323 45 330 66L341 102V139H19V55Q19 45 28 45" fill="url(#glass)" stroke="#193674" strokeWidth="3"/>
    <path d="M109 46v91M193 46v91M277 46v91" stroke="#87cafb" opacity=".3" strokeWidth="4"/>
    <path d="M19 113H341V140H19Z" fill="#253667"/>
    <path d="M19 140H341" stroke="#aaf0ff" strokeWidth="2"/>
    {[126,168,210,252,294].map((x) => <g key={x} transform={`translate(${x} 104)`}>
      <path d="M9 17v18" stroke="#688ac2" strokeWidth="6"/>
      <path d="M-4 -1L0 18Q1 22 5 22H25" stroke="#121f51" strokeWidth="11" strokeLinecap="round" fill="none"/>
      <path d="M-4 -1L0 18Q1 22 5 22H25" stroke="#6678dc" strokeWidth="7" strokeLinecap="round" fill="none"/>
      <path d="M10 -57v7l-5 8h10l-5-8" stroke="#ffd279" strokeWidth="2" fill="none"/>
    </g>)}
    {[66,293].map((x) => <g key={x} transform={`translate(${x} 155) rotate(${distance * 180 / (16 * Math.PI)})`}>
      <circle r="17" fill="#111932"/><circle r="11" fill="#99b7e6"/>
      <circle r="7" stroke="#293766" strokeWidth="6" fill="#48599a" strokeDasharray="5 3.796"/>
    </g>)}
    <rect x="11" y="116" width="7" height="19" rx="3" fill={braking ? '#ff505b' : '#9e355d'} style={{filter:braking ? 'drop-shadow(0 0 6px red)' : undefined}}/>
    <path d="M341 121h10v10h-10Z" fill="#fff5ab"/>
    <path d="M211 146h13m-4-3 4 3-4 3m7-6 4 3-4 3m7-6 4 3-4 3" fill="none" stroke="#fff" strokeWidth="1.7"/>
    <text x="350" y="23" fill="#fff" fontSize="11" fontWeight="700" textAnchor="end">前進方向 →</text>
  </>;
}

export function Rider({ thrown }: { thrown: boolean }) {
  return <g transform="translate(55 109)" stroke="#151c4e" strokeWidth="2">
    <path d="M-5 10l-3 17h-4M5 10l4 17h4" fill="none" strokeWidth="7" strokeLinecap="round"/>
    <rect x="-11" y="-13" width="22" height="28" rx="9" fill="#ebf4ff"/>
    <path d="M1 -9l-6 10h5l-1 9 7-12H1Z" fill="#ffb62b" stroke="none"/>
    <path d="M0 -37v-7"/><circle cy="-44" r="3.4" fill="#67fff4"/>
    <rect x="-17" y="-39" width="35" height="28" rx="12" fill="#e3f6ff"/>
    <rect x="-11" y="-34" width="27" height="18" rx="8" fill="#162458"/>
    <path d="M-3 -28v4M9 -28v4" stroke="#6ffaff" strokeLinecap="round" strokeWidth="3"/>
    <path d="M-10 -5l-4 10M10 -5l6 6h7" fill="none" stroke="#afbdff" strokeWidth="6" strokeLinecap="round"/>
    <circle cx="23" cy="1" r="4" fill="#fff"/>
    <text x="-27" y="-21" fontSize="11" fill="white" textAnchor="middle" stroke="none">你</text>
    {thrown && <path d="M22 -6v-5m-4 3-3-4m11 4 3-4" stroke="#ffd373" strokeWidth="1.5"/>}
  </g>;
}
