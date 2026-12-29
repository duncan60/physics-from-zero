import { useId, type CSSProperties } from 'react';

interface SimRangeProps {
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  valueText?: string;
}

/** 模擬用滑桿。使用瀏覽器原生的鍵盤操作，變動數值不會提交答案。 */
export function SimRange({ label, unit, value, min, max, step, onChange, valueText }: SimRangeProps): React.JSX.Element {
  const id = useId();
  const text = `${value} ${unit}`;
  return (
    <div className="lab-range">
      <div className="lp-slider-head">
        <label className="lp-slider-label" htmlFor={id}>{label}</label>
        <span className="lp-slider-value" aria-hidden="true">{text}</span>
      </div>
      <input
        id={id}
        type="range"
        className="lp-slider-input"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={valueText ?? text}
        onChange={(event) => onChange(event.target.valueAsNumber)}
        style={{ '--lp-slider-fill': `${100 * (value - min) / (max - min)}%` } as CSSProperties}
      />
    </div>
  );
}
