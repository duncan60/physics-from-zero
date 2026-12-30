import { useEffect, useId, useRef } from 'react';
import './stationScenes.css';

// 共用同一個畫布比例。背景可向畫布外延伸，主體留在右側，讓窄螢幕仍有空間排課名。
function Gradient({ id, colors, radial = false }: { id: string; colors: string[]; radial?: boolean }) {
  const stops = colors.map((color, i) => <stop key={i} offset={i / (colors.length - 1)} stopColor={color}/>);
  return radial
    ? <radialGradient id={id} cx=".32" cy=".21" r=".82">{stops}</radialGradient>
    : <linearGradient id={id} x1=".2" y1="0" x2=".65" y2="1">{stops}</linearGradient>;
}

function Glint({ x, y, size = 1 }: { x: number; y: number; size?: number }) {
  return <path className="scene-glint" transform={`translate(${x} ${y}) scale(${size})`}
    d="M0 -13Q1 -1 10 0Q1 1 0 13Q-1 1 -10 0Q-1 -1 0 -13" fill="#fff"/>;
}

function Wheel({ x, y, r }: { x: number; y: number; r: number }) {
  return <g transform={`translate(${x} ${y}) scale(${r / 22})`}>
    <circle r="22" fill="#15224c"/>
    <circle r="17" fill="#354368"/>
    <circle r="13" fill="#e3f6ff" stroke="#142747" strokeWidth="2"/>
    <g className="scene-wheel">
      {[0, 90, 180, 270].map(n => <circle key={n} cy="-8" r="2" fill="#6883ab" transform={`rotate(${n})`}/>)}
    </g>
    <circle r="5" fill="#6387ba"/>
  </g>;
}

function Bus() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-paint'} colors={['#fff68b','#ffcc30','#ff891b']}/>
      <Gradient id={id+'-glass'} colors={['#1c3476','#2664a4','#65dafa']}/>
      <Gradient id={id+'-ball'} radial colors={['#ffded0','#ff684b','#e22a59','#8d2768']}/>
    </defs>
    <circle cx="315" cy="82" r="65" fill="#fff6b0"/>
    <circle cx="315" cy="82" r="81" fill="#fff9c5" opacity=".19"/>
    <g fill="#dbf7ff" opacity=".83">
      <path d="M36 76q0-12 18-12a21 21 0 0 1 41-4q20 0 22 16Z"/>
      <path d="M298 65q0-12 21-12a25 25 0 0 1 46-7q26-6 35 19Z"/>
      <path d="M112 32h44m-61 0h4" stroke="white" strokeWidth="4" strokeLinecap="round"/>
    </g>
    <g className="city-strip">
      {[96,128,90,69,107,151,86,108,138,97,127,157,103,83,134,88].map((h,i) =>
        <g key={i} transform={`translate(${i*34-16} ${211-h})`}>
          <rect y="9" width="31" height={h} rx="3" fill={i%2 ? '#3889c6':'#6bb4d8'}/>
          <path d="M6 9V4H22V9M7 20h17M7 28h17M7 36h17M7 44h17" stroke="#bcecff" opacity=".48" strokeWidth="4"/>
        </g>)}
      <path fill="#159b91" d="M0 155Q35 114 71 145Q130 125 154 154L315 172Q348 111 374 148Q391 98 470 153V205H0Z"/>
    </g>
    <path d="M-15 179H465V440H-15Z" fill="#284782"/>
    <path d="M0 181H460" stroke="#b6e6fb" strokeWidth="6"/>
    <path className="road-mark" d="M0 220H470" stroke="#92d2ff" strokeWidth="5" strokeDasharray="62 38"/>
    <path d="M30 116h50M4 140h51M48 162h39" stroke="#e2fcff" strokeWidth="5" strokeLinecap="round"/>
    <ellipse cx="220" cy="201" rx="146" ry="10" fill="#0c235d" opacity=".55"/>
    <g className="bus-chassis">
      <rect x="114" y="75" width="123" height="15" rx="7" fill="#edfaff"/>
      <path d="M90 106Q90 84 115 84H293Q328 84 337 111L348 151V182Q348 188 339 188H98Q90 188 90 179Z"
        fill={`url(#${id}-paint)`} stroke="#ffdc4a" strokeWidth="3"/>
      <path d="M98 98Q99 91 115 91H294Q320 91 327 111L337 143H98Z" fill="#172758"/>
      {[105,148,191,234].map(x => <g key={x}>
        <rect x={x} y="99" width="37" height="37" rx="5" fill={`url(#${id}-glass)`}/>
        <path d={`M${x+24} 100h9l-21 35h-9Z`} fill="white" opacity=".19"/>
      </g>)}
      <path d="M280 99H304Q315 99 320 113L328 136H280Z" fill={`url(#${id}-glass)`}/>
      <path d="M298 100H307L287 135H280V131Z" fill="white" opacity=".5"/>
      <path d="M91 154H347V174H91Z" fill="#fff1c2"/>
      <path d="M91 170H347" stroke="#f8533f" strokeWidth="8"/>
      <path d="M290 145H345L348 184H290Z" fill="#ffaf19"/>
      <rect x="242" y="145" width="38" height="40" rx="4" fill="#e98712"/>
      <rect x="246" y="147" width="30" height="36" rx="3" fill="#ffce34"/>
      <path d="M262 148V186" stroke="#c36413" strokeWidth="2"/>
      <rect x="301" y="154" width="20" height="5" rx="2" fill="#dc6813"/>
      <rect x="301" y="163" width="20" height="5" rx="2" fill="#dc6813"/>
      <rect x="331" y="152" width="15" height="13" rx="5" fill="#fffbe3"/>
      <rect x="85" y="175" width="26" height="11" rx="5" fill="#283867"/>
      <rect x="318" y="175" width="36" height="12" rx="5" fill="#283867"/>
      <rect x="91" y="146" width="8" height="17" rx="3" fill="#ed3855"/>
      <path d="M334 131V115H347" stroke="#263255" strokeWidth="4" fill="none"/>
      <rect x="342" y="110" width="9" height="18" rx="4" fill="#282e53"/>
      <g transform="translate(19 0)">
        <path d="M173 136v-4a17 17 0 0 1 34 0v4" fill="#fcfbff"/>
        <rect x="176" y="118" width="28" height="16" rx="7" fill="#1a2754"/>
        <path d="M185 124v4m10-4v4" stroke="#65ffe6" strokeWidth="3" strokeLinecap="round"/>
        <path d="M190 117v-6" stroke="white" strokeWidth="2"/><circle cx="190" cy="110" r="3" fill="#ffd452"/>
      </g>
    </g>
    <Wheel x={137} y={182} r={22}/><Wheel x={293} y={182} r={22}/>
    <path d="M209 33V71" stroke="#fff" strokeWidth="4" strokeDasharray="4 6"/>
    <g transform="translate(15 1)">
      <g className="toss-ball">
        <circle cx="194" cy="26" r="18" fill={`url(#${id}-ball)`}/>
        <path d="M182 14Q184 31 206 37M177 29Q197 33 202 10" fill="none" stroke="#9a2848" strokeWidth="2"/>
        <ellipse cx="188" cy="16" rx="4" ry="2" fill="#fff6da"/>
      </g>
    </g>
  </>;
}

function Cart() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-box'} colors={['#fff482','#ffba20','#f4821f']}/>
      <Gradient id={id+'-arrow'} colors={['#fff9a4','#ffe657','#ffb521']}/>
      <Gradient id={id+'-apple'} radial colors={['#ffc2a7','#ff5766','#d0294d']}/>
    </defs>
    <path d="M16 166L158 26 221 105 307 8 480 156V250H16Z" fill="#acf1d1" opacity=".44"/>
    <path d="M225 100L307 8 370 64 332 54 310 70 294 49Z" fill="#edfff5"/>
    <path d="M0 157Q80 50 167 122T452 92V235H0Z" fill="#60bf86"/>
    {[56,94,121,324,366,399,434].map((x,i) => <path key={x}
      transform={`translate(${x} 190) scale(${[1.2,.79,.95,1.2,.95,1.55,1][i]})`}
      fill={i%2?'#0a806d':'#249d74'} d="M0 -98L-19 -56H-11L-26 -29H-16L-33 0H33L16 -29H26L11 -56H19Z"/>)}
    <path d="M0 184H470V440H0Z" fill="#156568"/>
    <path d="M0 187H469" stroke="#a0f19d" strokeWidth="9"/>
    <path d="M0 220H460" stroke="#79c8b4" strokeWidth="10" strokeDasharray="2 15"/>
    <path d="M0 216H460" stroke="#a1ecbe" strokeWidth="19" strokeDasharray="3 82"/>
    <ellipse cx="247" cy="199" rx="134" ry="9" fill="#063549" opacity=".45"/>
    <g className="force-arrow" transform="translate(19 14) scale(.72)">
      <path d="M53 55h52V36l43 34-43 34V85H53Z" fill="#08775d"/>
      <path d="M53 49h52V30l43 34-43 34V79H53Z" fill={`url(#${id}-arrow)`} stroke="#fff1a3" strokeLinejoin="round" strokeWidth="3"/>
      <path d="M38 53V75M25 59V69" stroke="#fff3ac" strokeWidth="6" strokeLinecap="round"/>
    </g>
    <g className="cart-body">
      <g stroke="#253d66" strokeWidth="11" strokeLinejoin="round" fill="none">
        <path d="M135 66H166L197 145 175 166H330"/>
        <path d="M178 90H348L324 145H197"/>
      </g>
      <g transform="rotate(-12 221 88)">
        <rect x="186" y="27" width="89" height="95" rx="6" fill={`url(#${id}-box)`}/>
        <path d="M188 40H275V52H188Z" fill="#ff981b"/>
        <path d="M219 28H241V64L231 57 219 64Z" fill="#fff6bd"/>
      </g>
      <g transform="rotate(16 298 77)">
        <path d="M274 58V38H310V58L320 71V110H264V71Z" fill="#f3fbff"/>
        <rect x="272" y="35" width="40" height="11" rx="3" fill="#2271d7"/>
        <path d="M265 77H320V104H265Z" fill="#51c8ed"/>
      </g>
      <g transform="translate(239 86)">
        <path d="M0-4Q3-25 21-24Q18-6 0-4" fill="#32c573"/>
        <path d="M0 8L-4-12" stroke="#6b482a" strokeWidth="5"/>
        <path d="M0 0C-45-20-29 58 0 44C29 58 45-20 0 0" fill={`url(#${id}-apple)`}/>
      </g>
      <path d="M175 90H348L324 145H197Z" fill="#77c4e7" fillOpacity=".28" stroke="#e9fcff" strokeWidth="7" strokeLinejoin="round"/>
      <path d="M201 91L218 145M233 91L240 145M266 91V145M297 91L289 145M324 91L309 145M186 116H336" fill="none" stroke="#d2f5ff" strokeWidth="4"/>
      <path d="M142 66H166L197 144 177 164H332" stroke="#b4ddec" fill="none" strokeWidth="7" strokeLinejoin="round"/>
      <path d="M130 65H163M181 90H348" fill="none" stroke="#fa464c" strokeWidth="12" strokeLinecap="round"/>
      <path d="M131 62H159M183 87H345" stroke="#ff9e88" strokeWidth="3" strokeLinecap="round"/>
      <Wheel x={197} y={183} r={17}/><Wheel x={312} y={183} r={17}/>
    </g>
    <path d="M85 127H144M115 143H157M80 143H94" stroke="#cdffda" strokeWidth="5" strokeLinecap="round"/>
  </>;
}

function Cradle() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-bar'} colors={['#fff8dd','#fbac64','#e34954']}/>
      <Gradient id={id+'-gold'} radial colors={['#fffcca','#ffe067','#ff9b29','#cf3855']}/>
      <Gradient id={id+'-silver'} radial colors={['#fff','#c5f9ff','#74bce4','#5352b5']}/>
    </defs>
    <g fill="none" stroke="#ffd8bd" strokeWidth="2" opacity=".38">
      <path d="M22 135Q211 295 416 107M33 93Q192 258 415 58" strokeDasharray="4 8"/>
      <path d="M29 115Q190 275 420 82"/>
    </g>
    <ellipse cx="229" cy="213" rx="183" ry="17" fill="#751850" opacity=".4"/>
    <path d="M88 198L115 176H355L379 198V209Q379 216 370 216H97Q88 216 88 208Z" fill="#42265d"/>
    <path d="M90 196L113 174H356L378 196Q383 203 372 203H95Q83 203 90 196" fill={`url(#${id}-bar)`}/>
    <path d="M131 180V53Q131 29 152 29H313Q334 29 334 53V180" stroke="#843260" fill="none" strokeWidth="12" strokeLinecap="round"/>
    <path d="M119 189V60Q119 40 139 40H326Q346 40 346 60V189" stroke={`url(#${id}-bar)`} fill="none" strokeWidth="13" strokeLinecap="round"/>
    <path d="M115 169V60Q115 36 139 36H324" stroke="#fff4b7" fill="none" strokeWidth="3" strokeLinecap="round"/>
    {[0,1,2,3,4].map(i => <g key={i} transform={`translate(${156 + i*38} 40)`}>
      <ellipse cy="149" rx="18" ry="4" fill="#802653" opacity=".45"/>
      <g className={i === 0 ? 'pendulum-a' : i === 4 ? 'pendulum-b' : undefined}>
        <path d="M-7 0L0 107 7 0" stroke="#ffe6c0" fill="none" strokeWidth="2"/>
        <rect x="-4" y="95" width="8" height="12" fill="#793661" rx="3"/>
        <circle cy="117" r="19" fill={`url(#${id}-${i === 0 || i === 4 ? 'gold':'silver'})`}/>
        <path d="M-13 113Q-11 107 -5 105" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      </g>
      <circle r="5" fill="#9e3a54" stroke="#ffdf98" strokeWidth="2"/>
    </g>)}
    <Glint x={364} y={51}/><Glint x={75} y={63} size={.68}/><Glint x={299} y={203} size={.75}/>
  </>;
}

function Speaker() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-box'} colors={['#ffeb9d','#ff9625','#f05e3f']}/>
      <Gradient id={id+'-cone'} colors={['#142552','#333676','#6075aa']}/>
      <Gradient id={id+'-dome'} radial colors={['#e8ffff','#8effeb','#0eacca','#1863aa']}/>
    </defs>
    <g stroke="#b5ffff" strokeWidth="2" strokeLinecap="round" opacity=".36">
      {Array.from({length:42},(_,i) => {
        const h = 10+65*Math.sin(i*.35)**2;
        return <path key={i} d={`M${i*11} ${124-h}v${h*2}`}/>;
      })}
    </g>
    <path d="M-25 182Q48 94 120 186T277 182T459 171V440H-25Z" fill="#13b9cb" opacity=".75"/>
    <path className="sound-ribbon" d="M-50 206Q1 143 52 206T154 206T256 206T358 206T460 206T562 206T664 206" stroke="#6af6ec" strokeWidth="5" fill="none"/>
    <g transform="translate(177 117) rotate(-13)">
      <path d="M-63 -84L-93 -68Q-104 -62 -104 -45V74Q-104 95 -84 97L6 108Q21 111 35 101L58 83Z" fill="#c54b33"/>
      <path d="M-86 -60V75Q-86 85 -76 87L10 97" fill="none" stroke="#fa8250" strokeWidth="5"/>
      <rect x="-75" y="-88" width="146" height="183" rx="24" fill={`url(#${id}-box)`} stroke="#ffcf6f" strokeWidth="4"/>
      <path d="M-69 -52V-63Q-69 -81 -46 -81H42" fill="none" stroke="#fff7c1" strokeWidth="5" strokeLinecap="round"/>
      {[-49,44].map(x => <circle key={x} cx={x} cy="-61" r="5" fill="#ad4435"/>)}
      <circle cx="-2" cy="-55" r="20" fill="#222250"/><circle cx="-2" cy="-55" r="10" fill={`url(#${id}-dome)`}/>
      <circle cx="-2" cy="26" r="58" fill="#232049" stroke="#ffda86" strokeWidth="4"/>
      <circle cx="-2" cy="26" r="47" fill={`url(#${id}-cone)`} stroke="#495593" strokeWidth="5"/>
      <g className="sound-cone">
        <circle cx="-2" cy="26" r="29" fill="#171b44"/>
        <circle cx="-2" cy="26" r="24" fill={`url(#${id}-dome)`}/>
        <path d="M-18 22q3-10 12-11" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round"/>
      </g>
    </g>
    <g strokeLinecap="round" fill="none" strokeWidth="9">
      {[0,1,2].map(i => <path key={i} className="wave-front" d={`M${275+i*22} ${96-i*19}q${20+i*22} ${23+i*19} 0 ${46+i*38}`}
        stroke={['#fff6a8','#91ffef','#e2faff'][i]} style={{animationDelay:`${i*.16}s`}}/>)}
    </g>
    <Glint x={244} y={32}/><Glint x={70} y={83} size={.8}/><Glint x={392} y={137} size={.8}/>
  </>;
}

function Magnet() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-red'} colors={['#ffac72','#ff4c57','#d51e54']}/>
      <Gradient id={id+'-blue'} colors={['#9efaff','#34c6fb','#3174eb']}/>
      <Gradient id={id+'-metal'} colors={['#ffffff','#d6f3ff','#98adeb']}/>
    </defs>
    <g fill="none" stroke="#79dbff" strokeWidth="3" opacity=".45">
      <path d="M-10 37h85l42 42h46M-20 56H64l42 42H135M43 207h37l28-28h52M46 223H90l26-26h54M313 147l40-40h96M313 164l37-37h94M342 24H420"/>
      {[[74,37],[63,56],[109,179],[115,197],[353,107],[350,127],[342,24]].map(([x,y])=><circle key={y} cx={x} cy={y} r="5" fill="#cffcff"/>)}
    </g>
    <g transform="translate(213 115) rotate(32)">
      <g stroke="#87faff" strokeWidth="2.5" fill="none">
        {[0,1,2].map(i => <path className="flux-flow" key={i} d={`M-59 -55C-59 ${-86-22*i} 59 ${-86-22*i} 59 -55`} strokeDasharray="6 5"/>)}
      </g>
      <path d="M-62 -58V27A59 59 0 0 0 56 27V-58" fill="none" stroke="#152b75" strokeWidth="48" transform="translate(-6 10)"/>
      <path d="M-59 -55V27A59 59 0 0 0 0 86" fill="none" stroke={`url(#${id}-red)`} strokeWidth="44"/>
      <path d="M59 -55V27A59 59 0 0 1 0 86" fill="none" stroke={`url(#${id}-blue)`} strokeWidth="44"/>
      <path d="M-76 -32V27Q-76 73 -37 92M44 -33V25" stroke="#fff" strokeOpacity=".6" strokeWidth="5" strokeLinecap="round" fill="none"/>
      {[-59,59].map(x=><g key={x}>
        <rect x={x-22} y="-66" width="44" height="26" rx="3" fill={`url(#${id}-metal)`}/>
        <path d={`M${x-21} -65h42`} stroke="#fff" strokeWidth="3"/>
      </g>)}
      <path d="M-67 2V-20L-51 2V-20M67-17Q65-21 59-21C47-21 48-11 59-10C71-9 70 3 59 3Q53 3 51 0"
        stroke="white" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </g>
    <g fill="none" stroke="#d1f7ff" strokeWidth="4" strokeLinecap="round">
      <path className="iron-clip" d="M0 -5V15a10 10 0 0 0 20 0V-12a7 7 0 0 0-14 0V15a4 4 0 0 0 8 0V-4" transform="translate(140 34) rotate(-49)"/>
      <path className="iron-clip" d="M0 -5V15a10 10 0 0 0 20 0V-12a7 7 0 0 0-14 0V15a4 4 0 0 0 8 0V-4" transform="translate(327 71) rotate(50)"/>
    </g>
    <path d="M102 93L63 140H85L77 166 118 119H95Z" fill="#ffdc4f" stroke="#fff0a2" strokeWidth="3" strokeLinejoin="round"/>
    <Glint x={323} y={182}/><Glint x={206} y={18} size={.7}/>
  </>;
}

function Prism() {
  const id = useId();
  const colors = ['#ff495b','#ff993a','#ffe63b','#56f396','#39eafe','#6586ff','#d177ff'];
  return <>
    <defs>
      <Gradient id={id+'-glass'} colors={['#f3ffff','#80dcff','#7769e9','#5139bd']}/>
      <Gradient id={id+'-facet'} colors={['#e1ffff','#5ed3ff','#6d62dd']}/>
    </defs>
    <g fill="none" stroke="#988aff" strokeWidth="1.5" opacity=".46">
      <path d="M14 213H457M26 224H440M34 241H443M34 205H440"/>
      {Array.from({length:13},(_,i) => <path key={i} d={`M${133+16*i} 192L${i*60-135} 280`}/>)}
    </g>
    <ellipse fill="#98b6ff" opacity=".48" cx="225" cy="204" rx="123" ry="9"/>
    <g strokeLinejoin="round">
      <path d="M110 206L218 22 247 33 351 198 324 206Z" fill={`url(#${id}-facet)`} stroke="#b2e6ff" strokeWidth="3"/>
      <path d="M110 206L218 22 324 206Z" fill={`url(#${id}-glass)`} stroke="#e6ffff" strokeWidth="4"/>
      <path d="M126 197L218 40 203 143Z" fill="#f1ffff" opacity=".42"/>
      <path d="M126 197L203 143 307 197Z" fill="#5142b8" opacity=".7"/>
      <path d="M134 192L218 50 301 192Z" fill="none" stroke="#fff" strokeWidth="2" opacity=".45"/>
    </g>
    <path d="M6 162L175 96" stroke="#c2eaff" strokeWidth="21" opacity=".23"/>
    <path d="M6 162L175 96" stroke="white" strokeWidth="7"/>
    <path d="M175 92L264 98 277 124 175 100Z" fill="#fff" opacity=".9"/>
    <g className="spectrum">
      {colors.map((color,i) => <path key={color} fill={color} stroke={color} strokeWidth="1"
        d={`M${261+i*2} ${96+i*3.5}L480 ${166+i*17}v18L${263+i*2} ${100+i*3.5}Z`}/>)}
    </g>
    <path className="beam-sheen" d="M6 162L175 96 267 106 490 231" stroke="#fff" strokeWidth="9" strokeDasharray="33 540" fill="none"/>
    <Glint x={175} y={97} size={1.45}/><Glint x={267} y={105} size={1.7}/>
    <Glint x={320} y={48}/><Glint x={121} y={61} size={.7}/><Glint x={356} y={75} size={.6}/>
  </>;
}

function Atom() {
  const id = useId();
  return <>
    <defs>
      <Gradient id={id+'-p'} radial colors={['#ffede3','#ff8e77','#ff3b78','#a32375']}/>
      <Gradient id={id+'-n'} radial colors={['#f2fffa','#7ff7ff','#43a2ea','#4334ac']}/>
      <radialGradient id={id+'-cloud'}>
        <stop stopColor="#fff3ff"/><stop offset=".45" stopColor="#ec95ff" stopOpacity=".73"/>
        <stop offset="1" stopColor="#c577ff" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="231" cy="118" r="137" fill={`url(#${id}-cloud)`}/>
    <g transform="translate(231 119)">
      <g className="quantum-cloud">
        {[62,85,105].map((r,i) => <circle key={r} r={r} fill="none" stroke="#ffdcff" strokeWidth={2+i} strokeLinecap="round"
          strokeDasharray={['1 9','1 14','1 20'][i]} opacity=".63"/>)}
      </g>
      {[-39,39,0].map((a,i) => <ellipse key={a} transform={`rotate(${a})`} rx={i===2?146:124} ry="49"
        fill="none" stroke={i===2?'#6ceafa':'#f9b8ff'} strokeWidth="3" opacity=".83"/>)}
      {[[0,-32],[28,-21],[33,10],[16,33],[-17,30],[-32,-2],[-25,-24],[6,-7],[-9,10],[19,13]].map(([x,y],i) =>
        <circle key={i} cx={x} cy={y} r={i<7?18:21} fill={`url(#${id}-${i%2?'n':'p'})`}/>)}
      <g stroke="#fff" strokeWidth="3.5" strokeLinecap="round">
        <path d="M-18 10H0M-9 1V19M25 10H41M33 2V18M-8 -32H8M0 -40V-24"/>
      </g>
      {[-39,39,0].map((a,i) => <g key={a} transform={`rotate(${a})`}>
        <g className={`electron electron-${i}`} transform={['translate(124 0)','translate(-124 0)','translate(146 0)'][i]}>
          <circle r="19" fill="#ffdb65" opacity=".23"/>
          <circle r="11" fill="#ffcb36" stroke="#fff3b6" strokeWidth="3"/>
          <path d="M-4 0H4" stroke="#a1452b" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </g>)}
    </g>
    <Glint x={172} y={29} size={.7}/><Glint x={349} y={56}/><Glint x={97} y={167} size={.68}/>
  </>;
}

const scenes = [Bus, Cart, Cradle, Speaker, Magnet, Prism, Atom];

export function StationScene({ id }: { id: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const Scene = scenes[id - 1];
  // 只在看得到插圖時播放短動畫。未支援觀察器的瀏覽器保留完整靜態構圖。
  useEffect(() => {
    const svg = ref.current;
    if (!svg || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      svg.classList.toggle('in-view', entry.intersectionRatio >= .6);
    }, { threshold: .6 });
    observer.observe(svg);
    return () => observer.disconnect();
  }, []);
  if (!Scene) return null;
  return (
    <svg ref={ref} className="station-scene" viewBox="0 0 420 240" aria-hidden="true" focusable="false">
      <Scene/>
    </svg>
  );
}
