import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { orderedLessonIds, reviewLessonId, stations } from '../content/stations';
import { emptyProgress } from '../lib/progress';
import { ExtensionLesson } from './ExtensionLesson';
import { JourneyComplete } from './JourneyComplete';

it('少一次複習時不顯示全破關，星數只計課程與複習的完美紀錄', () => {
  const ids = [...orderedLessonIds, ...stations.map(s => reviewLessonId(s.id))];
  const progress = { ...emptyProgress(), completed: ids, perfect: [...ids, 'unknown'], xp: 2302 };
  const { rerender } = render(<JourneyComplete progress={{ ...progress, completed: ids.filter(id => id !== 'review-2') }}/>);
  expect(screen.queryByText('七站全破關！')).toBeNull();
  rerender(<JourneyComplete progress={progress}/>);
  expect(screen.getByText('完美 ★ 55 / 55 · 2302 XP')).toBeVisible();
  rerender(<JourneyComplete progress={{ ...progress, perfect: ids.slice(1) }}/>);
  expect(screen.getByText(/剩下的 1 顆星/)).toBeVisible();
});

it.each([
  [2, '沿斜面向上 3 N'], [3, '向左'], [4, '5 N'], [5, '往反方向轉'], [6, '用凸透鏡讓光線提早會聚'],
] as const)('第 %i 站的延伸課可展開並重試', (id, answer) => {
  render(<ExtensionLesson stationId={id}/>);
  fireEvent.click(screen.getByText('延伸課'));
  if (id === 5) {
    fireEvent.click(screen.getByText('反轉電流'));
    expect(screen.getByText(/線圈會逆時針轉/)).toBeVisible();
  }
  const wrong = screen.getAllByRole('button', { pressed: false }).find(b => b.textContent !== answer);
  fireEvent.click(wrong!);
  expect(screen.getByText('再想想。')).toBeVisible();
  fireEvent.click(screen.getByText(answer));
  expect(screen.getByText('答對了！')).toBeVisible();
});
