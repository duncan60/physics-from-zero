import { useState } from 'react';

const stages = [
  { name: '提起', angle: 0, direction: '向上', result: '同向，做正功' },
  { name: '平移', angle: 90, direction: '向前', result: '垂直，做零功' },
  { name: '放低', angle: 180, direction: '向下', result: '反向，做負功' },
];

export function WorkDirection(): React.JSX.Element {
  const [stage, setStage] = useState(stages[0]);
  return (
    <div className="sim-panel work-lab" role="group" aria-label="比較三段搬運">
      <div className="sim-options">
        {stages.map((item) => (
          <button key={item.name} type="button" aria-pressed={stage === item} onClick={() => setStage(item)}>
            {item.name}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 320 112" aria-hidden="true" fontSize="16" fontWeight="700">
        <g fill="var(--primary-text)">
          <text x="16" y="62">托力</text>
          <path d="M76 25l-11 15h8v44h6V40h8Z" />
        </g>
        <g transform="translate(144 57)" data-move={stage.angle}>
          <g key={stage.name} className="work-bag">
            <path d="M-12 -10v-8a12 12 0 0 1 24 0v8" stroke="var(--gold-text)" strokeWidth="4" fill="none" />
            <path d="M-22 -10h44l3 36h-50Z" fill="var(--gold-chip)" stroke="var(--gold-text)" strokeWidth="2" />
            <path d="M0 18Q-15 14 -12 0Q0 1 0 18M0 18Q1 -2 14 0Q14 15 0 18" fill="var(--primary-strong)" />
          </g>
        </g>
        <g fill="var(--info)">
          <path transform={`rotate(${stage.angle} 213 55)`} d="M213 25l-11 15h8v44h6V40h8Z" />
          <text x="260" y="62">移動</text>
        </g>
      </svg>
      <div role="status">托力向上，袋子{stage.direction}移動。<br />{stage.result}。</div>
    </div>
  );
}
