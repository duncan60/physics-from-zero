/** 地圖、課內步驟共用的七站圖章。 */
export function StationIcon({ id }: { id: number }): React.JSX.Element {
  const symbols = [
    <g>
      <rect x="3" y="5" width="26" height="21" rx="6" fill="#ffae1b"/>
      <rect x="5" y="8" width="22" height="10" rx="3" fill="#294b99"/>
      <path d="M8 19V8M17 19V8" stroke="#ffae1b" strokeWidth="2"/>
      <path d="M3 21H29" stroke="#fff" strokeWidth="2"/>
      <circle cx="9" cy="26" r="4" fill="#263761"/><circle cx="23" cy="26" r="4" fill="#263761"/>
    </g>,
    <g>
      <path d="M9 10V5H19V14H9" fill="#ffb627"/><circle cx="23" cy="11" r="5" fill="#ff6353"/>
      <path d="M7 12H30L26 21H10" fill="#42cea6"/>
      <path d="M2 6H6L11 22H26" fill="none" stroke="#067265" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="13" cy="27" r="3" fill="#264363"/><circle cx="24" cy="27" r="3" fill="#264363"/>
    </g>,
    <g>
      <path d="M8 29V6H29V29M5 29H31" stroke="#a65b90" strokeWidth="2.5" strokeLinejoin="round" fill="none"/>
      <path d="M4 15L13 6M20 21V6M26 21V6" fill="none" stroke="#a65b90" strokeWidth="1.5"/>
      <circle cx="5" cy="14" r="4.3" fill="#ff9a24"/><circle cx="18" cy="21" r="4.3" fill="#ff6175"/><circle cx="26" cy="21" r="4.3" fill="#ff9a24"/>
    </g>,
    <g stroke="#0aa8bc" strokeWidth="3.5" strokeLinecap="round">
      {[7,16,25,12,21].map((x,i) => <path key={x} d={`M${x} ${[13,4,13,9,9][i]} V${[19,28,19,23,23][i]}`}/>)}
    </g>,
    <g transform="rotate(35 16 16)" strokeWidth="7" fill="none">
      <path d="M8 5V17a8 8 0 0 0 8 8" stroke="#ef526f"/><path d="M24 5V17a8 8 0 0 1 -8 8" stroke="#5588ef"/>
    </g>,
    <g>
      <path d="M0 19L12 14" stroke="#7963da" strokeWidth="3"/>
      <path d="M4 26L16 4L28 26Z" fill="#92d9ff" stroke="#6668db" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M19 14L32 16" stroke="#ff4756" strokeWidth="3"/>
      <path d="M19 16L32 20" stroke="#ffb928" strokeWidth="3"/>
      <path d="M19 18L32 25" stroke="#27b995" strokeWidth="3"/>
    </g>,
    <g fill="none" stroke="#995aec" strokeWidth="1.9">
      {[0,60,120].map(a => <ellipse key={a} transform={`rotate(${a} 16 16)`} cx="16" cy="16" rx="14.3" ry="5.2"/>)}
      <circle cx="16" cy="16" r="1.7" fill="#995aec"/>
    </g>,
  ];
  return <svg aria-hidden="true" width="32" height="32" viewBox="0 0 32 32">{symbols[id - 1]}</svg>;
}

export function PlanetLogo(): React.JSX.Element {
  return (
    <svg className="site-logo" width="44" height="44" viewBox="0 0 44 44" aria-hidden="true">
      <g transform="rotate(-32 22 22)">
        <circle cx="22" cy="22" r="14.5" fill="#6050ef" />
        <path d="M8 17C-11 25 9 29 22 29S55 25 36 17" stroke="#6455fb" strokeWidth="3.6" fill="none"/>
        <path d="M7.5 21Q20 26 36.5 21" stroke="var(--surface)" strokeWidth="2.5" fill="none"/>
        <ellipse cx="20" cy="12" rx="4" ry="1.7" fill="#afaaff"/>
      </g>
      <path fill="#ffb634" d="M35 0Q35 6 41 6Q35 6 35 12Q34 6 29 6Q34 6 35 0"/>
    </svg>
  );
}
