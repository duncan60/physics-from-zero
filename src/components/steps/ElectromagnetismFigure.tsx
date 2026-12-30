import { useState } from 'react';
import type { ConceptStep } from '../../lib/types';

type Diagram = Exclude<NonNullable<ConceptStep['diagram']>, 'work-direction'>;

function Connections() {
  return <>
    {[false, true].map((parallel, i) => (
      <g key={i} transform={`translate(${i * 160} 0)`}>
        <text x="80" y="21">{parallel ? '並聯' : '串聯'}</text>
        <path d="M76 138H17V50H143V138H84" fill="none" stroke="#7eeaff" strokeWidth="3"/>
        <path d="M76 124V152M84 131V145" stroke="#fff" strokeWidth="3"/>
        <text x="65" y="132" fill="#ffd677">+</text>
        {parallel && <g fill="#fff">
          <path d="M17 90H143" stroke="#7eeaff" strokeWidth="3"/>
          <circle cx="17" cy="90" r="5"/><circle cx="143" cy="90" r="5"/>
        </g>}
        {['甲','乙'].map((name, j) => (
          <g key={name} transform={`translate(${parallel ? 80 : 51 + j * 58} ${parallel ? 50 + j * 40 : 50})`}>
            <rect x="-20" y="-12" width="40" height="24" rx="3" stroke="#ffda81" strokeWidth="2" fill="#513658"/>
            <text y="5">{name}</text>
          </g>
        ))}
        <text x="80" y="176" fill="#7eeaff">{parallel ? '分成兩條支路' : '只有一條路'}</text>
      </g>
    ))}
  </>;
}

function Field() {
  return <>
    {[1,-1].map(sign => <g key={sign} transform={`translate(160 93) scale(1 ${sign})`}>
      {[0,1,2].map(i => <g key={i}>
        <path d={`M-78 0 C${-106-i*39} 0 -103 ${32+i*23} 0 ${32+i*23} S${106+i*39} 0 78 0`}
          stroke="#78e3ff" strokeWidth="2" fill="none"/>
        <path d={`M-6 ${26+i*23}l13 6 -13 6Z`} fill="#78e3ff"/>
      </g>)}
    </g>)}
    <rect x="75" y="75" width="170" height="36" rx="6" fill="#dc4354"/>
    <path d="M160 75H239Q245 75 245 81V105Q245 111 239 111H160Z" fill="#295cbe"/>
    <text x="96" y="99">N</text><text x="224" y="99">S</text>
  </>;
}

function Motor({ reverse }: { reverse: boolean }) {
  return <>
    <text x="160" y="18" fill="#7eeaff">磁場向右 →</text>
    {[62, 91, 120].map(y => <path key={y} d={`M48 ${y}H272m-11 -6 11 6 -11 6`} fill="none" stroke="#7eeaff" strokeWidth="2"/>)}
    <path d="M105 91H215" stroke="#aea6ef" strokeWidth="8"/>
    <circle cx="160" cy="91" r="9" stroke="white" fill="#2d3261" strokeWidth="2"/>
    {[false,true].map(right => {
      const up = right === reverse;
      return <g key={String(right)} transform={`translate(${right ? 215 : 105} 91)`}>
        <rect x={right ? 57 : -93} y="-49" width="36" height="98" rx="5" fill={right ? '#295cbe' : '#dc4354'}/>
        <text x={right ? 75 : -75} y="6">{right ? 'S' : 'N'}</text>
        <circle r="15" fill="#22244e" stroke="#ffda81" strokeWidth="3"/>
        {up ? <circle r="5" fill="#fff"/> : <path d="M-6 -6L6 6M-6 6L6 -6" stroke="white" strokeWidth="3"/>}
        <path d="M-3 -18V-46H-10L0 -60 10 -46H3V-18Z" fill="#ffda81" transform={up ? '' : 'rotate(180)'}/>
        <text x={right ? -24 : 24} y={up ? -39 : 49} fill="#ffda81">力</text>
      </g>;
    })}
    <text x="160" y="177">⊙ 電流朝你　⊗ 電流背向你</text>
  </>;
}

export function ElectromagnetismFigure({ diagram }: { diagram: Diagram }) {
  const [reverse, setReverse] = useState(false);
  const caption = diagram === 'connections' ? '甲、乙兩個電阻接上電池。沿著藍線找找看，電流在哪裡分流？'
    : diagram === 'field' ? '在磁鐵外，磁力線從 N 極出發，指向 S 極。'
    : reverse ? '左側受力向下，右側向上，線圈會逆時針轉。' : '左側受力向上，右側向下，線圈會順時針轉。';
  return <figure className="em-figure">
    <svg viewBox="0 0 320 190" className="lab-figure" role="img" aria-label={caption}>
      {diagram === 'connections' ? <Connections/> : diagram === 'field' ? <Field/> : <Motor reverse={reverse}/>}
    </svg>
    <figcaption aria-live="polite">{caption}</figcaption>
    {diagram === 'motor' && <button type="button" onClick={() => setReverse(!reverse)}>反轉電流</button>}
  </figure>;
}
