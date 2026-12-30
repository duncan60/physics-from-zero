import { hasCompletedJourney, JourneyComplete } from './JourneyComplete';
import { useId, useRef, useState, useEffect, useMemo } from 'react';
import type { MouseEvent } from 'react';
import { orderedLessonIds, reviewLessonId, reviewOf, reviewStationOf, stations } from '../content/stations';
import { OrbitBuddy } from './OrbitBuddy';
import { useReducedMotion } from './useReducedMotion';
import { StationScene } from './StationScenes';
import { StationIcon } from './SpaceArt';
import { loadRun } from '../lib/runs';
import { getStorage, isLessonUnlocked } from '../lib/progress';
import type { Progress } from '../lib/progress';
import type { Lesson, Station } from '../lib/types';
import { routeToHash } from '../lib/router';
import type { Route } from '../lib/router';

// 完美（完成，而且拿過完美：金色、星星）；已完成；可以上（目前這一課是 current，其他還沒上、但已解鎖的是 available）；鎖住。
// 每站的「本站重點與複習」用同一套狀態，只是可以做的時候一律是 available（見 nodeStates）。
type LessonState = 'perfect' | 'completed' | 'current' | 'available' | 'locked';

const STATUS_TEXT: Record<LessonState, string> = {
  perfect: '完美',
  completed: '已完成',
  current: '可以上',
  available: '可以上',
  locked: '鎖住',
};

/**
 * 這一課能不能打開：依解鎖規則已解鎖，或是已經上過（課程順序以後改了，上過的課也還能複習）。
 * 地圖和課程網址都用這一個判斷，地圖上點得到的課，打開時一定不會顯示「還沒解鎖」。
 */
export function canOpenLesson(progress: Progress, lessonId: string): boolean {
  // 每站的複習（review-站號）也是一課，但不在上課順序裡：照複習的規則。
  const reviewStation = reviewStationOf(lessonId);
  if (reviewStation !== undefined) return canOpenReview(progress, reviewStation);
  return progress.completed.includes(lessonId) || isLessonUnlocked(orderedLessonIds, progress.completed, lessonId);
}

/**
 * 這一站的「本站重點與複習」（總結頁 #/review/站號 和複習 #/lesson/review-站號）能不能打開：
 * 這一站的每一課都完成了；或是已經做過這一站的複習（和上過的課一樣：以後這一站多了新課，做過的複習也還能再做）。
 * 這一站沒有複習、沒有課，或根本沒有這一站，都打不開。和 canOpenLesson 一樣，地圖和網址都用這一個判斷。
 * 只看這一站自己：做不做複習，都不影響下一站的解鎖（下一站第一課只看這一站最後一課，見 isLessonUnlocked）。
 */
export function canOpenReview(progress: Progress, stationId: number): boolean {
  const station = stations.find((s) => s.id === stationId);
  if (station === undefined || station.lessons.length === 0 || reviewOf(stationId) === undefined) return false;
  if (progress.completed.includes(reviewLessonId(stationId))) return true;
  return station.lessons.every((lesson) => progress.completed.includes(lesson.id));
}

/** 這一站路線上的節點：每一課，有複習的話最後再加「本站重點與複習」。 */
type PathNodeData = { kind: 'lesson'; id: string; lesson: Lesson } | { kind: 'review'; id: string; stationId: number };

function pathNodes(station: Station): PathNodeData[] {
  const nodes: PathNodeData[] = station.lessons.map((lesson) => ({ kind: 'lesson', id: lesson.id, lesson }));
  if (station.lessons.length > 0 && reviewOf(station.id) !== undefined) {
    nodes.push({ kind: 'review', id: reviewLessonId(station.id), stationId: station.id });
  }
  return nodes;
}

/** 已完成的節點：拿過完美就是 perfect。完美清單只增不減；只有真的完成了的才算（存檔被改過、清單裡有沒完成的，也不會因此變金色）。 */
function doneState(progress: Progress, id: string): LessonState {
  return progress.perfect.includes(id) ? 'perfect' : 'completed';
}

/** 地圖上每個節點的狀態，key 是課程 id（複習是 review-站號）。 */
function nodeStates(progress: Progress): Map<string, LessonState> {
  const states = new Map<string, LessonState>();
  let currentFound = false;
  for (const id of orderedLessonIds) {
    if (progress.completed.includes(id)) {
      states.set(id, doneState(progress, id));
    } else if (canOpenLesson(progress, id)) {
      // 依上課順序，第一個還沒上完、可以上的課，就是目前這一課。
      states.set(id, currentFound ? 'available' : 'current');
      currentFound = true;
    } else {
      states.set(id, 'locked');
    }
  }
  // 複習是選擇性的，不在上課順序裡：可以做時是 available，不搶走下一站第一課「目前這一課」的位置。
  for (const station of stations) {
    for (const node of pathNodes(station)) {
      if (node.kind !== 'review') continue;
      if (progress.completed.includes(node.id)) states.set(node.id, doneState(progress, node.id));
      else states.set(node.id, canOpenReview(progress, node.stationId) ? 'available' : 'locked');
    }
  }
  return states;
}

// ---- 圖示（裝飾用，aria-hidden；狀態一定也有文字） ----
function CheckIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
      <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function StarIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">
      <path
        d="M12 3.5l2.35 5.76 6.21.46-4.76 4.02 1.49 6.04L12 16.5l-5.29 3.28 1.49-6.04-4.76-4.02 6.21-.46z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon(): React.JSX.Element {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
      <path d="M8.5 5.5v13l10-6.5z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}

function LockIcon(props: { size?: number }): React.JSX.Element {
  const size = props.size ?? 26;
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="currentColor" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

function StateIcon(props: { state: LessonState }): React.JSX.Element {
  switch (props.state) {
    case 'perfect':
      return <StarIcon />;
    case 'completed':
      return <CheckIcon />;
    case 'current':
    case 'available':
      return <PlayIcon />;
    case 'locked':
      return <LockIcon />;
  }
}

function NodeLabel(props: { node: PathNodeData }): React.JSX.Element {
  const { node } = props;
  if (node.kind === 'lesson') {
    // 中間的空白讓螢幕閱讀器念成「1-1 慣性 可以上」
    return (
      <span className="path-node-label">
        <span className="path-node-id">{node.lesson.id}</span> <span className="path-node-title">{node.lesson.title}</span>
      </span>
    );
  }
  // 畫面上看得出是哪一站（就在那一站的路線上）；螢幕閱讀器列出所有連結時，靠「第 N 站」分辨每一站的複習。
  return (
    <span className="path-node-label">
      <span className="lp-sr-only">{`第 ${node.stationId} 站`}</span> <span className="path-node-title">本站重點與複習</span>
    </span>
  );
}

function PathNode(props: { node: PathNodeData; state: LessonState; onOpen: (route: Route) => void }): React.JSX.Element {
  const { node, state, onOpen } = props;
  const [hint, setHint] = useState(false);
  const run = state === 'current' && node.kind === 'lesson'
    ? loadRun(getStorage(), node.id, node.lesson.steps.map(step => step.id)) : null;
  const content = (
    <>
      <span className="path-node-circle">
        <StateIcon state={state} />
      </span>
      <span className="lesson-info">
        <span>
          <NodeLabel node={node} />{' '}
          {state === 'locked' && hint ? <span className="lesson-meta">
            {node.kind === 'review' ? '完成本站所有課程後解鎖' : `先完成 ${orderedLessonIds[orderedLessonIds.indexOf(node.id) - 1]} 再回來！`}
          </span> : node.kind === 'lesson' && (
            <span className="lesson-meta">
              {run ? `接續第 ${run.nextStep + 1} 步` : `${node.lesson.steps.length} 個步驟`}
              {node.lesson.steps.some(step => step.kind === 'sim') && <span>互動實驗</span>}
            </span>
          )}
        </span>{' '}
        {state === 'current' || state === 'available' ? (
          <span className="start-lesson">
            <span className="lp-sr-only">{STATUS_TEXT[state]}</span>
            <span aria-hidden="true">{node.kind === 'review' ? '看重點' : run ? '繼續' : '出發'}</span>
            <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        ) : (
          <span className="path-node-status">{STATUS_TEXT[state]}</span>
        )}
      </span>
    </>
  );

  if (state === 'locked') {
    return (
      <button type="button" className="path-node path-node--locked"
        aria-expanded={hint} onClick={() => setHint(!hint)} onBlur={() => setHint(false)}>
        {content}
      </button>
    );
  }

  // 課程打開那一課；本站重點與複習打開總結頁（從總結頁再按「開始複習」）。
  const route: Route = node.kind === 'lesson' ? { name: 'lesson', id: node.id } : { name: 'review', stationId: node.stationId };
  // 用真的連結（有 href），長按、在新分頁開啟都能用；一般點擊交給 onOpen。
  const open = (event: MouseEvent<HTMLAnchorElement>): void => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onOpen(route);
  };
  return (
    <a className={`path-node path-node--${state}`} href={routeToHash(route)} onClick={open} aria-current={state === 'current' ? 'step' : undefined}>
      {content}
    </a>
  );
}

/** 上完了（不論有沒有拿到完美）：這一課之後的路線畫成走過的樣子。 */
function isDone(state: LessonState | undefined): boolean {
  return state === 'completed' || state === 'perfect';
}

const introductions = [
  '公車等速直行，向上拋的球會落在哪裡？',
  '同樣的推力，空車和滿車誰加速得快？',
  '碰撞之後，能量和動量跑去哪了？',
  '聲音怎麼傳到耳朵？熱又怎麼傳遞？',
  '電流能產生磁場，移動磁鐵也能發電嗎？',
  '一束白光穿過稜鏡，怎麼變成了彩虹？',
  '從原子出發，探索光速與時間。',
];

type MapProps = { progress: Progress; onOpen: (route: Route) => void };

function StationSection({ station, states, onOpen }: {
  station: Station; states: Map<string, LessonState>; onOpen: MapProps['onOpen'];
}): React.JSX.Element {
  const titleId = useId();
  const [showStars, setShowStars] = useState(false);
  const starsId = useId();
  const nodes = pathNodes(station);
  const stars = nodes.filter(node => states.get(node.id) === 'perfect').length;
  const challenge = nodes.find(node => {
    const state = states.get(node.id);
    return state === 'completed' || state === 'current' || state === 'available';
  });
  const count = station.lessons.filter(l => isDone(states.get(l.id))).length;
  const total = station.lessons.length;
  const locked = total > 0 && station.lessons.every(l => states.get(l.id) === 'locked');
  return (
    <section id={`station-${station.id}`} className="station" data-station={station.id} aria-labelledby={titleId} tabIndex={-1}>
      <div className="station-banner">
        <StationScene id={station.id} />
        <div className="station-copy">
          <h2 id={titleId} className="station-title">
            <span className="station-number">{`第 ${station.id} 站`}</span> <span className="station-name">{station.title}</span>
          </h2>
          <p>{introductions[station.id - 1]}</p>
          {total === 0 ? <span>即將推出</span> : (
            <div className="station-progress">
              <span className="map-meter"><span style={{ width: `${count / total * 100}%` }} /></span>
              <span>{count} / {total} 課</span>
            </div>
          )}
        </div>
      </div>
      {total > 0 && (
        <>
          <div className="station-heading">
            <span>{locked ? '完成上一站的課程後解鎖' : `${total} 堂課${nodes.length > total ? ' · 1 次複習' : ''}`}</span>
            <button type="button" className="star-count" aria-expanded={showStars} aria-controls={starsId}
              onClick={() => setShowStars(!showStars)}>
              <StarIcon /> 集星任務 {stars} / {nodes.length}
              <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
          <div className="star-mission" id={starsId} hidden={!showStars}>
            {showStars && (
              <>
                <p>{stars === nodes.length ? '整片星空都被你點亮了！' : '一關裡每道題都一次答對，就能點亮一顆星。複習也有一顆！'}</p>
                <div className="collectibles">
                  {nodes.map(node => {
                    const name = node.kind === 'review' ? '複習' : node.id;
                    const state = states.get(node.id);
                    const earned = state === 'perfect';
                    return (
                      <button key={node.id} type="button" disabled={state === 'locked'}
                        aria-label={`${name} ${earned ? '已集星' : '未集星'}`}
                        className={earned ? 'earned' : undefined}
                        onClick={() => onOpen(node.kind === 'lesson' ? { name: 'lesson', id: node.id } : { name: 'review', stationId: station.id })}>
                        <StarIcon />{name}
                      </button>
                    );
                  })}
                </div>
                {challenge && <p>下一顆星在「{challenge.kind === 'review' ? '本站複習' : challenge.lesson.title}」，點星星就能挑戰。</p>}
              </>
            )}
          </div>
          <div className="course-space">
            <div className="map-buddy">
              <OrbitBuddy mood={locked ? 'think' : count === total ? 'cheer' : 'wave'} />
            </div>
            <ol className="path-list">
              {nodes.map((node, i) => (
                <li key={node.id} className={`path-step path-step--${node.kind}`}>
                  {i < nodes.length - 1 && (
                    <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none"
                      className={isDone(states.get(node.id)) ? 'path-segment path-segment--done' : 'path-segment'}>
                      <path d="M0 0 C0 64 100 36 100 100" vectorEffect="non-scaling-stroke"/>
                    </svg>
                  )}
                  <PathNode node={node} state={states.get(node.id) ?? 'locked'} onOpen={onOpen} />
                </li>
              ))}
            </ol>
          </div>
        </>
      )}
    </section>
  );
}

/** 導覽不改 hash，上一頁仍按原本的課程紀錄運作。 */
export function PathMap({ progress, onOpen }: MapProps): React.JSX.Element {
  const states = useMemo(() => nodeStates(progress), [progress]);
  const sections = useMemo(() => stations.map(station => (
    <StationSection key={station.id} station={station} states={states} onOpen={onOpen} />
  )), [states, onOpen]);
  const completed = orderedLessonIds.filter(id => isDone(states.get(id))).length;
  const current = stations.find(station => station.lessons.some(l => states.get(l.id) === 'current'));
  const [active, setActive] = useState(current?.id ?? 1);
  const nav = useRef<HTMLDivElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const root = map.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>('.station'));
    function sync() {
      const threshold = Math.max(140, window.innerHeight * 0.25);
      const visible = sections.filter(section => section.getBoundingClientRect().top <= threshold);
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      if (visible.length) setActive(atEnd ? stations[stations.length - 1].id : stations[visible.length - 1].id);
    }
    // App 換頁後會先回到頂端。只在進入地圖時定位，跨頁籤同步進度不打斷瀏覽。
    const frame = requestAnimationFrame(() => {
      const next = root.querySelector<HTMLElement>('[aria-current="step"]');
      if (next && next.getBoundingClientRect().bottom > window.innerHeight - 16 && window.scrollY === 0) {
        const station = next.closest<HTMLElement>('.station');
        if (station && next.getBoundingClientRect().bottom - station.getBoundingClientRect().top < window.innerHeight - 100) {
          station.scrollIntoView?.({ block: 'start' });
        } else next.scrollIntoView?.({ block: 'center' });
      }
      sync();
    });
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, []);

  useEffect(() => {
    const strip = nav.current;
    const item = strip?.querySelector<HTMLElement>('[aria-current]');
    if (!strip || !item) return;
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: item.offsetLeft + (item.offsetWidth - strip.clientWidth) / 2, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [active, reduced]);

  function jump(id: number) {
    const section = document.getElementById(`station-${id}`);
    section?.focus({ preventScroll: true });
    const near = Math.abs(id - active) <= 1;
    if (!near) setActive(id);
    section?.scrollIntoView?.({ behavior: reduced || !near ? 'auto' : 'smooth', block: 'start' });
  }

  return (
    <div className="map" ref={map}>
      <nav className="station-nav" aria-label="學習地圖">
        <div className="nav-title">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
            <path d="M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17"/>
          </svg>
          學習地圖
        </div>
        <div className="station-strip" ref={nav}>
          {stations.map(station => (
            <button key={station.id} type="button" className="station-jump" data-station={station.id} onClick={() => jump(station.id)}
              aria-current={active === station.id ? 'location' : undefined}>
              <span className="station-icon"><StationIcon id={station.id}/></span>
              <span className="jump-text"><small>第 {station.id} 站</small> {station.title}</span>
              {station.lessons.length > 0 && (station.lessons.every(l => isDone(states.get(l.id))) ? <CheckIcon/> :
                station.lessons.every(l => states.get(l.id) === 'locked') ? <LockIcon size={17}/> : <span className="here-dot" />)}
            </button>
          ))}
        </div>
        <div className="overall">
          <div>總學習進度 <strong>{completed} / {orderedLessonIds.length} 課</strong></div>
          <span className="map-meter"><span style={{ width: `${completed / orderedLessonIds.length * 100}%` }} /></span>
        </div>
      </nav>
      <div className="stations">
        {hasCompletedJourney(progress) && (
          <details className="extension journey-replay">
            <summary>★ 查看全破關紀念</summary>
            <JourneyComplete progress={progress} />
          </details>
        )}
        {sections}
      </div>
    </div>
  );
}
