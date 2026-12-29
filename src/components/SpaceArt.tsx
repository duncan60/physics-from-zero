import { useId } from 'react';

/** 地圖、課內步驟共用的七站圖章。 */
export function StationIcon({ id }: { id: number }): React.JSX.Element {
  const symbols = [
    <g transform="rotate(39 16 16)">
      <path fill="#fc744c" d="M11 16Q4 18 5 27L13 23H19L27 27Q28 18 21 16Z" />
      <path fill="#7162fa" d="M16 2C9 7 9 17 11 23H21C23 17 23 7 16 2Z"/>
      <circle fill="white" cx="16" cy="13" r="3.2"/><path fill="#ffad24" d="M13 25Q16 36 19 25Z"/>
    </g>,
    <g><path fill="#28a878" d="M15 10Q14 2 24 3Q23 10 15 10"/><path fill="#f65c56" d="M16 11C4 5 1 19 10 28Q12 30 16 28Q20 30 22 28C31 19 28 5 16 11"/>
      <path d="M9 18Q9 15 12 14" stroke="white" fill="none" strokeWidth="2" strokeLinecap="round"/></g>,
    <path fill="#ffa212" stroke="#ffa212" strokeWidth="2.5" strokeLinejoin="round" d="M18 3L6 18H15L13 29L26 13H17Z"/>,
    <g stroke="#108de8" strokeWidth="3.5" strokeLinecap="round">
      {[7,16,25,12,21].map((x,i) => <path key={x} d={`M${x} ${[13,4,13,9,9][i]} V${[19,28,19,23,23][i]}`}/>)}
    </g>,
    <g transform="rotate(35 16 16)" strokeWidth="7" fill="none">
      <path d="M8 5V17a8 8 0 1 0 16 0V5" stroke="#ef526f"/><path d="M8 5V11M24 5V11" stroke="#5588ef"/>
    </g>,
    <g stroke="#ed9821" strokeLinecap="round" strokeWidth="2.6">
      <circle fill="#ffc53f" stroke="none" cx="16" cy="16" r="7.7"/>
      {[0,45,90,135,180,225,270,315].map(a => <path key={a} transform={`rotate(${a} 16 16)`} d="M16 2v3"/>)}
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

/** 用獨立的 SVG id，捲動到其他站時不會引用到第一站的漸層。 */
export function SpaceScene(): React.JSX.Element {
  const id = useId();
  function paint(name: string) { return `url(#${id}-${name})`; }
  const colors = {
    hull: ['#b3bdfb','#fff','#f7f5ff','#a3a5ec'],
    fin: ['#ffbd62','#ff8052','#ff514d','#cc3170'],
    glass: ['#74f9ff','#57bdfa','#3772ed','#17389e'],
    world: ['#ffe699','#ffb565','#ff8273','#d458a9'],
    cloud: ['#dacfff','#aa9aff','#8776f3','#7060de'],
  };
  return (
    <svg className="space-scene" width="440" height="248" viewBox="0 0 440 248" aria-hidden="true">
      <defs>
        {Object.entries(colors).map(([name, stops]) => (
          <linearGradient key={name} id={id + '-' + name} x2={name === 'hull' ? 1 : 0.26} y2={name === 'hull' ? 0 : 1}>
            {stops.map((stop, i) => <stop key={i} offset={i / 3} stopColor={stop}/>)}
          </linearGradient>
        ))}
        <path id={id+'-star'} d="M0 -10Q1 -1 8 0Q1 1 0 10Q-1 1 -8 0Q-1 -1 0 -10"/>
      </defs>
      <g fill="white">
        {[[35,136],[71,35],[115,96],[142,155],[212,20],[325,149],[362,65],[417,37],[391,122],[152,54],[119,19],[42,203],[288,183],[231,202],[231,61],[72,161],[346,12]].map(([cx,cy],i) =>
          <circle key={i} cx={cx} cy={cy} r={i%3+1} opacity={0.45+i%3/4}/>)}
        {[[93,135,1],[183,43,1.2],[346,106,1],[406,79,0.65],[15,69,0.75],[287,143,0.7],[160,116,0.55],[272,17,0.6]].map(([x,y,k],i) =>
          <use key={i} href={'#'+id+'-star'} transform={`translate(${x} ${y}) scale(${k})`} fill={i%3===0?'#ffdf7e':'white'}/>)}
      </g>
      <g className="orbit-planet" transform="translate(90 73) rotate(-21)">
        <g className="orbit-world">
          <ellipse rx="48" ry="11" fill="none" stroke="#ffd4a1" strokeWidth="4"/>
          <circle r="29" fill={paint('world')}/>
          <path d="M-28 -7Q-2 -4 26 -13L28 -7Q0 2 -29 -1Z" fill="#ffebbf" opacity=".4"/>
          <path d="M-48 0a48 11 0 0 0 96 0" fill="none" stroke="#ffe3bb" strokeWidth="4.5"/>
        </g>
      </g>
      <g className="orbit-small" transform="translate(375 189) rotate(18)">
        <circle r="24" fill={paint('glass')}/>
        <path d="M-23 -6Q-5 -1 22 -9L23 -4Q0 5 -24 0M-22 9Q-3 14 23 6L21 11Q-4 19 -19 14" fill="#a5f3ff" opacity=".5"/>
      </g>
      <g stroke="#d0ceff" strokeLinecap="round" fill="none">
        <path d="M114 214l84 -78M214 169l-38 35M304 70l-22 20M306 133l-40 38M246 31l-23 23M382 36l-29 27" opacity=".52" strokeWidth="2.5"/>
        <path d="M-2 178C33 237 148 207 212 175S400 81 466 116" strokeDasharray="6 8" strokeWidth="1.6" opacity=".6"/>
      </g>
      <path d="M26 254Q58 212 88 226Q100 194 142 210C166 169 210 189 227 225Q243 221 265 237C271 194 319 176 341 218Q370 203 390 225Q411 196 448 200V254Z" fill={paint('cloud')} opacity=".65"/>
      <g className="map-rocket">
        <g transform="translate(250 110) rotate(43)">
          <g className="rocket-flame">
            <path d="M-20 62Q-28 82 0 132Q28 82 20 62" fill="#ff863c"/>
            <path d="M-13 62Q-19 88 0 113Q19 88 13 62" fill="#ffdb56"/>
            <path d="M-7 62Q-12 80 0 94Q12 80 7 62" fill="#fff6c3"/>
          </g>
          <path d="M-21 42L-26 63Q0 73 26 63L21 42" fill="#333691"/>
          <path d="M-28 2Q-68 27 -56 74Q-34 53 -15 51H15Q34 53 56 74Q68 27 28 2" fill={paint('fin')}/>
          <path d="M0 -105C-34 -79 -51 -16 -26 50Q0 59 26 50C51 -16 34 -79 0 -105Z" fill={paint('hull')}/>
          <path d="M0 -105Q-18 -91 -28 -61Q0 -51 28 -61Q18 -91 0 -105Z" fill={paint('fin')}/>
          <path d="M-22 -67Q-16 -82 -9 -86" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" opacity=".6"/>
          <path d="M-30 38Q0 46 30 38L27 50Q0 59 -27 50Z" fill={paint('fin')}/>
          <circle cy="-14" r="23" fill="#a8aaef"/>
          <circle cy="-16" r="22" fill="#383986"/>
          <circle cy="-16" r="17" fill={paint('glass')}/>
          <path d="M-10 -19Q-8 -26 0 -27" stroke="white" opacity=".8" strokeWidth="4" strokeLinecap="round" fill="none"/>
          <path d="M0 16Q-15 45 0 84Q15 45 0 16Z" fill={paint('fin')}/>
        </g>
      </g>
      <path d="M72 260Q108 221 145 235Q177 191 214 229Q250 203 268 241Q285 239 296 250Q321 219 351 235Q379 209 408 228Q434 187 463 216V265Z" fill={paint('cloud')}/>
    </svg>
  );
}
