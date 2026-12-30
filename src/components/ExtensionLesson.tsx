import { useState } from 'react';
import { extensions } from '../content/extensions';
import { ElectromagnetismFigure } from './steps/ElectromagnetismFigure';

export function ExtensionLesson({ stationId }: { stationId: number }) {
  const lesson = extensions[stationId];
  const [selected, setSelected] = useState<number>();
  if (!lesson) return null;
  const correct = selected === lesson.answer;
  return <details className="extension">
    <summary><span>延伸課</span> {lesson.title}</summary>
    {lesson.notes.map((note, i) => <div key={i}>
      <p>{note}</p>
      {stationId === 5 && i === 0 && <ElectromagnetismFigure diagram="motor"/>}
    </div>)}
    <fieldset>
      <legend>試試看 · 不計分</legend>
      <p>{lesson.question}</p>
      {lesson.options.map((option, i) => (
        <button type="button" key={option} aria-pressed={selected === i}
          className={selected === i ? correct ? 'right' : 'retry' : undefined}
          onClick={() => setSelected(i)}>{option}</button>
      ))}
      <div role="status">{selected !== undefined && <p>
        <strong>{correct ? '答對了！' : '再想想。'}</strong>{correct ? lesson.explanation : lesson.hint}
      </p>}</div>
    </fieldset>
  </details>;
}
