import { orderedLessonIds, reviewLessonId, reviewOf, stations } from '../content/stations';
import type { Progress } from '../lib/progress';
import { StationIcon } from './SpaceArt';

const reviews = stations.filter(s => reviewOf(s.id)).map(s => reviewLessonId(s.id));
const goals = [...orderedLessonIds, ...reviews];

export function hasCompletedJourney(progress: Progress): boolean {
  return goals.every(id => progress.completed.includes(id));
}

export function JourneyComplete({ progress }: { progress: Progress }) {
  if (!hasCompletedJourney(progress)) return null;
  const stars = goals.filter(id => progress.perfect.includes(id)).length;
  return <section className="journey" aria-label="全破關紀念" role="region">
    <svg className="journey-medal" viewBox="0 0 200 96" aria-hidden="true">
      <g transform="rotate(-12 100 48)">
        <ellipse cx="100" cy="48" rx="90" ry="22" stroke="#9abaff" fill="none" strokeDasharray="3 4"/>
        <circle cx="100" cy="48" r="42" fill="#b45816" stroke="#ffdd76" strokeWidth="3"/>
        <circle cx="100" cy="45" r="37" fill="#ffb333" stroke="#fff7c0" strokeWidth="3"/>
        <path d="M100 14L110 34 133 37 116 54 120 77 100 66 80 77 84 54 67 37 90 34Z" fill="#eb861c"/>
        <path d="M100 11L110 31 133 34 116 51 120 74 100 63 80 74 84 51 67 34 90 31Z" fill="#fffbd8"/>
        <circle cx="14" cy="54" r="5" fill="#67effb"/>
        <circle cx="179" cy="38" r="6" fill="#ffa4dc"/>
      </g>
      <path fill="#ffe681" d="M38 14l3 10 10 3-10 3-3 10-3-10-10-3 10-3ZM164 54l3 12 12 3-12 3-3 12-3-12-12-3 12-3Z"/>
    </svg>
    <h2>七站全破關！</h2>
    <p>{orderedLessonIds.length} 課和 {reviews.length} 次複習，全部完成。</p>
    <div className="journey-track" aria-hidden="true">
      {stations.map(s => <StationIcon key={s.id} id={s.id}/>)}
    </div>
    <strong>完美 ★ {stars} / {goals.length}　·　{progress.xp} XP</strong>
    <p>{stars === goals.length ? '每一關都拿到完美，整片星空都亮了！' : '回到各站的集星任務，挑戰剩下的 ' + (goals.length - stars) + ' 顆星。'}</p>
  </section>;
}
