import { act, fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import App from './App';
import { reviewLessonId, reviewOf, stations } from './content/stations';
import { STORAGE_KEY, emptyProgress } from './lib/progress';
import type { Progress } from './lib/progress';
import { RUNS_KEY, saveRun } from './lib/runs';

// 本機預覽頁（只在開發模式有）：用真的 App 和真的上課畫面。Vitest 底下 import.meta.env.DEV 是 true；
// 正式網站的行為用 vi.stubEnv('DEV', false) 模擬。

const lessons = stations.flatMap((station) => station.lessons);

// 防連點（換畫面後約 250 ms 內的按鈕不算數），和 App.lessons.test.tsx 一樣用假的時鐘。
const SETTLE_MS = 500;

beforeEach(() => {
  vi.useFakeTimers({ shouldAdvanceTime: true });
  window.localStorage.clear();
  window.location.hash = '';
  vi.spyOn(window, 'scrollTo').mockImplementation(() => {}); // jsdom 沒有實作 scrollTo
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  window.localStorage.clear();
  window.location.hash = '';
});

function setupUser() {
  return userEvent.setup({ delay: SETTLE_MS, advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
}

const button = (name: string) => screen.getByRole('button', { name });

/** 上課畫面現在在第幾步（從 0 算起）：進度條的目前值。 */
function currentIndex(): number {
  return Number(screen.getByRole('progressbar', { name: '課程進度' }).getAttribute('aria-valuenow'));
}

/** 瀏覽器的上一頁：等 popstate，再等緊接著的 hashchange 和畫面更新。 */
async function goBack(): Promise<void> {
  const popped = new Promise<void>((resolve) => window.addEventListener('popstate', () => resolve(), { once: true }));
  window.history.back();
  await act(async () => {
    await popped;
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

it('開發模式：#/preview 是預覽頁，列出每一課每一步；這一頁沒有「預覽模式」提示列', () => {
  window.location.hash = '#/preview';
  render(<App />);
  expect(screen.getByRole('heading', { level: 2, name: '本機預覽' })).toBeInTheDocument();
  const stepCount = lessons.reduce((sum, lesson) => sum + lesson.steps.length, 0)
    + stations.reduce((sum, station) => sum + (reviewOf(station.id)?.steps.length ?? 0), 0);
  expect(screen.getAllByText('從這裡開始', { selector: 'button' })).toHaveLength(stepCount);
  expect(screen.queryByText('預覽模式：不會存進度')).not.toBeInTheDocument();
});

it('預覽頁的「回到地圖」回到地圖', async () => {
  window.location.hash = '#/preview';
  render(<App />);
  await setupUser().click(button('回到地圖'));
  expect(screen.getByRole('link', { name: /慣性/ })).toBeInTheDocument();
  expect(window.location.hash).toBe('#/');
});

it('按「從這裡開始」：從那一步開始上課（網址 #/preview/課程/步驟，步驟從 1 算起），上方有「預覽模式：不會存進度」', async () => {
  window.location.hash = '#/preview';
  render(<App />);
  const lesson = lessons[2];
  expect(lesson.steps.length).toBeGreaterThanOrEqual(4);
  await setupUser().click(button(`從這裡開始：${lesson.id} 第 4 步`));

  expect(window.location.hash).toBe(`#/preview/${lesson.id}/4`);
  expect(screen.getByText('預覽模式：不會存進度')).toBeInTheDocument();
  expect(screen.getByText(lesson.title)).toBeInTheDocument(); // 上課畫面上方的課程名稱
  expect(currentIndex()).toBe(3); // 第 4 步，進度條從 0 算起
  expect(screen.queryByRole('heading', { name: '本機預覽' })).not.toBeInTheDocument();
});

it('直接打開 #/preview/課程/步驟：從那一步開始，不管那一課解鎖了沒有（空的進度，第 2 站的課）', () => {
  const lesson = stations[1].lessons[2];
  window.location.hash = `#/preview/${lesson.id}/2`;
  render(<App />);
  expect(screen.getByText(lesson.title)).toBeInTheDocument();
  expect(screen.getByText('預覽模式：不會存進度')).toBeInTheDocument();
  expect(currentIndex()).toBe(1);
  expect(screen.queryByText(/還沒解鎖/)).not.toBeInTheDocument();
});

it('每一站的複習也能從任何一步開始（複習還沒解鎖也一樣），名稱是「第 N 站複習」', () => {
  const stationId = stations.find((station) => reviewOf(station.id) !== undefined)?.id ?? 0;
  const review = reviewOf(stationId);
  if (review === undefined) throw new Error('沒有任何一站有複習');
  window.location.hash = `#/preview/${reviewLessonId(stationId)}/3`;
  render(<App />);
  expect(screen.getByText(`第 ${stationId} 站複習`)).toBeInTheDocument();
  expect(currentIndex()).toBe(2);
});

it('預覽時不顯示「回報問題」（localhost 不該開 issue）；正常上課還是有', () => {
  window.location.hash = `#/preview/${lessons[0].id}/1`;
  const { unmount } = render(<App />);
  expect(screen.queryByRole('link', { name: /回報問題/ })).not.toBeInTheDocument();
  expect(screen.queryByText('需要 GitHub 帳號')).not.toBeInTheDocument();
  unmount();

  window.location.hash = `#/lesson/${lessons[0].id}`;
  render(<App />);
  expect(screen.getByRole('link', { name: /回報問題/ })).toBeInTheDocument();
});

it('找不到的課或超出範圍的步驟：說明找不到，「回到預覽頁」回到預覽頁', async () => {
  for (const hash of ['#/preview/9-9/1', `#/preview/${lessons[0].id}/${lessons[0].steps.length + 1}`]) {
    window.location.hash = hash;
    const { unmount } = render(<App />);
    expect(screen.getByRole('heading', { name: '找不到這一步' }), hash).toBeInTheDocument();
    await setupUser().click(button('回到預覽頁'));
    expect(window.location.hash).toBe('#/preview');
    expect(screen.getByRole('heading', { level: 2, name: '本機預覽' })).toBeInTheDocument();
    unmount();
  }
});

it('預覽到最後一步：完成畫面照常出現，但不存進度、不加 XP、不碰 localStorage；「回到地圖」回到預覽頁', async () => {
  const seeded: Progress = { ...emptyProgress(), completed: [lessons[0].id], xp: 55, streak: 2, lastActiveDay: '2026-10-20' };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  const before = window.localStorage.getItem(STORAGE_KEY);
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  const removeItem = vi.spyOn(Storage.prototype, 'removeItem');
  const clear = vi.spyOn(Storage.prototype, 'clear');

  // 最後一步是觀念卡的課：一直按「繼續」就到完成畫面
  const lesson = lessons.find((l) => l.steps[l.steps.length - 1].kind === 'concept');
  if (lesson === undefined) throw new Error('找不到最後一步是觀念卡的課');
  window.location.hash = `#/preview/${lesson.id}/${lesson.steps.length}`;
  render(<App />);
  const user = setupUser();
  expect(currentIndex()).toBe(lesson.steps.length - 1);
  await user.click(button('繼續'));

  expect(screen.getByRole('heading', { name: '完成這一課' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '看本站重點' })).not.toBeInTheDocument();
  await user.click(button('回到地圖'));
  expect(window.location.hash).toBe('#/preview');
  expect(screen.getByRole('heading', { level: 2, name: '本機預覽' })).toBeInTheDocument();

  expect(window.localStorage.getItem(STORAGE_KEY)).toBe(before);
  expect(setItem).not.toHaveBeenCalled();
  expect(removeItem).not.toHaveBeenCalled();
  expect(clear).not.toHaveBeenCalled();
});

it('預覽完之後沒有進度的瀏覽器，localStorage 還是空的', async () => {
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  const lesson = lessons.find((l) => l.steps[l.steps.length - 1].kind === 'concept');
  if (lesson === undefined) throw new Error('找不到最後一步是觀念卡的課');
  window.location.hash = `#/preview/${lesson.id}/${lesson.steps.length}`;
  render(<App />);
  const user = setupUser();
  await user.click(button('繼續'));
  await user.click(button('回到地圖'));
  expect(window.localStorage.length).toBe(0);
  expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
  expect(setItem).not.toHaveBeenCalled();
});

it('中途按「離開」：回到預覽頁，沒有存任何東西', async () => {
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  window.location.hash = `#/preview/${lessons[0].id}/1`;
  render(<App />);
  await setupUser().click(button('離開'));
  expect(window.location.hash).toBe('#/preview');
  expect(screen.getByRole('heading', { level: 2, name: '本機預覽' })).toBeInTheDocument();
  expect(window.localStorage.length).toBe(0);
  expect(setItem).not.toHaveBeenCalled();
});

it('上一頁：從預覽中的一步回到預覽頁', async () => {
  window.location.hash = '#/preview';
  render(<App />);
  const lesson = lessons[0];
  await setupUser().click(button(`從這裡開始：${lesson.id} 第 2 步`));
  expect(currentIndex()).toBe(1);
  await goBack();
  expect(window.location.hash).toBe('#/preview');
  expect(screen.getByRole('heading', { level: 2, name: '本機預覽' })).toBeInTheDocument();
});

it('正式網站（DEV 是 false）：#/preview 和 #/preview/課程/步驟 都是地圖，沒有預覽頁也沒有「從這裡開始」', () => {
  vi.stubEnv('DEV', false);
  for (const hash of ['#/preview', `#/preview/${lessons[0].id}/2`, '#/preview/review-1/1']) {
    window.location.hash = hash;
    const { unmount } = render(<App />);
    expect(screen.getByRole('link', { name: /慣性/ }), hash).toBeInTheDocument(); // 地圖
    expect(screen.queryByRole('heading', { name: '本機預覽' }), hash).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /從這裡開始/ }), hash).not.toBeInTheDocument();
    expect(screen.queryByText('預覽模式：不會存進度'), hash).not.toBeInTheDocument();
    expect(screen.queryByRole('progressbar'), hash).not.toBeInTheDocument(); // 沒有進入上課
    unmount();
  }
});

it('預覽不讀也不寫課內存檔：有存檔也從指定的那一步開始，沒有「從上次…」；做完也不清掉', async () => {
  const lesson = lessons.find((l) => l.steps[l.steps.length - 1].kind === 'concept');
  if (lesson === undefined) throw new Error('找不到最後一步是觀念卡的課');
  saveRun(window.localStorage, { lessonId: lesson.id, nextStep: 2, nextStepId: lesson.steps[2].id, stepCount: lesson.steps.length, stepMissed: false, stats: { questions: 0, clean: 0, combo: 0, bestCombo: 0, comboXp: 0 }, elapsedMs: 0 });
  const before = window.localStorage.getItem(RUNS_KEY);
  const getItem = vi.spyOn(Storage.prototype, 'getItem');
  const setItem = vi.spyOn(Storage.prototype, 'setItem');
  const removeItem = vi.spyOn(Storage.prototype, 'removeItem');

  window.location.hash = `#/preview/${lesson.id}/1`;
  const { unmount } = render(<App />);
  expect(currentIndex()).toBe(0);
  expect(screen.queryByText(/^從上次的第 \d+ 步繼續$/)).not.toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '從頭開始' })).not.toBeInTheDocument();
  unmount();

  window.location.hash = `#/preview/${lesson.id}/${lesson.steps.length}`;
  render(<App />);
  await setupUser().click(button('繼續'));
  expect(screen.getByRole('heading', { name: '完成這一課' })).toBeInTheDocument();

  expect(getItem.mock.calls.filter(([key]) => key === RUNS_KEY)).toHaveLength(0);
  expect(setItem).not.toHaveBeenCalled();
  expect(removeItem).not.toHaveBeenCalled();
  expect(window.localStorage.getItem(RUNS_KEY)).toBe(before);
});

it('3-1 切換搬運方向可以比較功的正負，按繼續才進下一題', async () => {
  window.location.hash = '#/preview/3-1/4';
  render(<App />);
  const user = setupUser();
  const diagram = screen.getByRole('group', { name: '比較三段搬運' });
  for (const [name, result] of [['提起', '正功'], ['平移', '零功'], ['放低', '負功']]) {
    await user.click(button(name));
    expect(button(name)).toHaveAttribute('aria-pressed', 'true');
    expect(diagram).toHaveTextContent(result);
    expect(currentIndex()).toBe(3);
  }
  await user.click(button('繼續'));
  expect(currentIndex()).toBe(4);
});

it('3-4 落球從靜止到剛碰地前，位能轉成動能，力學能保持 50 J', async () => {
  window.location.hash = '#/preview/3-4/2';
  render(<App />);
  const slider = screen.getByRole('slider', { name: '落下距離' });
  for (const distance of [0, 0.5, 2.5, 5, 1]) {
    fireEvent.change(slider, { target: { value: String(distance) } });
    const energy = `離地 ${5 - distance} 公尺，重力位能 ${50 - 10 * distance} J，動能 ${10 * distance} J，力學能 50 J`;
    expect(slider).toHaveAttribute('aria-valuetext', `落下 ${distance} 公尺，${energy}`);
    expect(screen.getByRole('img', { name: energy })).toBeInTheDocument();
  }
  expect(currentIndex()).toBe(1);
  await setupUser().click(button('繼續'));
  expect(currentIndex()).toBe(2);
});

it('4-1 繩波往右走，紅點留在同一位置上下振動，振幅與波長可分開調整', async () => {
  window.location.hash = '#/preview/4-1/3';
  render(<App />);
  const time = screen.getByRole('slider', { name: '時間' });
  const amplitude = screen.getByRole('slider', { name: '振幅' });
  const string = screen.getByRole('img', { name: /波往右傳/ });
  const mark = string.querySelector('circle');
  const x = mark?.getAttribute('cx');
  expect(time).toHaveAttribute('aria-valuetext', expect.stringContaining('中線上方 3 公分'));
  fireEvent.change(time, { target: { value: '0.5' } });
  expect(time).toHaveAttribute('aria-valuetext', '0.5 秒，紅點在 2 公尺處，在中線上');
  fireEvent.change(amplitude, { target: { value: '4' } });
  fireEvent.change(time, { target: { value: '1' } });
  expect(string).toHaveAccessibleName(/中線下方 4 公分/);
  const user = setupUser();
  await user.click(button('1 公尺'));
  expect(string).toHaveAccessibleName(/波長 1 公尺，振幅 4 公分.*中線上方 4 公分/);
  expect(mark).toHaveAttribute('cx', x);
  expect(currentIndex()).toBe(2);
  await user.click(button('繼續'));
  expect(currentIndex()).toBe(3);
});

it('4-3 試聽跟著頁首音效開關，靜音仍能比較三張波形', async () => {
  window.location.hash = '#/preview/4-3/5';
  render(<App />);
  const user = setupUser();
  expect(screen.getByRole('img', { name: /甲，250 Hz.*振動 2 次，振幅是甲的 1 倍/ })).toBeVisible();
  expect(screen.getByRole('img', { name: /乙，500 Hz.*振動 4 次，振幅是甲的 1 倍/ })).toBeVisible();
  expect(button('試聽乙（500 Hz）')).toBeEnabled();
  await user.click(button('音效：開'));
  await user.click(button('丙'));
  expect(button('試聽丙（250 Hz）')).toBeDisabled();
  expect(screen.getByRole('img', { name: /丙，250 Hz.*振動 2 次，振幅是甲的 2 倍/ })).toBeVisible();
  await user.click(button('音效：關'));
  await user.click(button('試聽丙（250 Hz）'));
  expect(currentIndex()).toBe(4);
  await user.click(button('繼續'));
  expect(currentIndex()).toBe(5);
});

it('4-7 熱水質量改變時，兩邊交換的熱量一樣多，水的總質量不變', async () => {
  window.location.hash = '#/preview/4-7/3';
  render(<App />);
  const slider = screen.getByRole('slider', { name: '熱水質量' });
  for (const hot of [100, 200, 300, 400]) {
    fireEvent.change(slider, { target: { value: String(hot) } });
    const temp = 20 + 60 * hot / (hot + 100);
    const result = `混合後 ${100 + hot} 公克，${temp}°C，冷水升 ${temp - 20}°C，熱水降 ${80 - temp}°C`;
    expect(slider).toHaveAttribute('aria-valuetext', `${hot} 公克，${result}`);
    expect(screen.getByRole('img', { name: /冷水 100 公克/ })).toHaveAccessibleName(expect.stringContaining(result));
  }
  expect(currentIndex()).toBe(2);
  await setupUser().click(button('繼續'));
  expect(currentIndex()).toBe(3);
});

function changeSlider(name: string, value: number) {
  fireEvent.change(screen.getByRole('slider', { name }), { target: { value: String(value) } });
}

it('5-3 開關控制回路，接通後電流隨電壓和電阻變化', async () => {
  window.location.hash = '#/preview/5-3/2';
  render(<App />);
  const user = setupUser();
  const reading = screen.getByRole('status', { name: '實驗結果' });
  expect(reading).toHaveTextContent('回路斷開，電流 0 A');
  await user.click(button('接通開關'));
  expect(reading).toHaveTextContent('6 V ÷ 6 Ω = 1 A');
  changeSlider('電壓', 12);
  expect(reading).toHaveTextContent('12 V ÷ 6 Ω = 2 A');
  changeSlider('電阻', 9);
  expect(reading).toHaveTextContent('12 V ÷ 9 Ω ≈ 1.33 A');
  await user.click(button('斷開開關'));
  expect(reading).toHaveTextContent('電流 0 A');
  expect(currentIndex()).toBe(1);
});

it('5-4 切斷乙，串聯全部斷路，並聯的甲仍有電流', async () => {
  window.location.hash = '#/preview/5-4/2';
  render(<App />);
  const user = setupUser();
  const reading = screen.getByRole('status', { name: '實驗結果' });
  expect(reading).toHaveTextContent('甲 0.5 A，乙 0.5 A，總電流 0.5 A');
  await user.click(button('切斷乙的線路'));
  expect(reading).toHaveTextContent('甲 0 A，乙 0 A，總電流 0 A');
  await user.click(button('並聯'));
  expect(reading).toHaveTextContent('甲 1 A，乙 0 A，總電流 1 A');
  await user.click(button('接回乙的線路'));
  expect(reading).toHaveTextContent('甲 1 A，乙 1 A，總電流 2 A');
});

it('6-2 從法線量入射角與反射角，垂直入射會原路返回', () => {
  window.location.hash = '#/preview/6-2/2';
  render(<App />);
  for (const angle of [0, 25, 85]) {
    changeSlider('入射角', angle);
    expect(screen.getByRole('img')).toHaveAccessibleName(`從空氣射向鏡面，入射角 ${angle}°，反射角 ${angle}°`);
  }
});

it('6-3 光路服從折射定律，從水射向空氣才有全反射', async () => {
  window.location.hash = '#/preview/6-3/3';
  render(<App />);
  const reading = screen.getByRole('status', { name: '實驗結果' });
  changeSlider('入射角', 30);
  expect(reading).toHaveTextContent('折射角約 22.1°');
  await setupUser().click(button('水到空氣'));
  expect(reading).toHaveTextContent('折射角約 41.7°');
  changeSlider('入射角', 48);
  expect(reading).toHaveTextContent('折射角');
  changeSlider('入射角', 49);
  expect(reading).toHaveTextContent('全反射，反射角 49°');
  changeSlider('入射角', 0);
  expect(reading).toHaveTextContent('折射角約 0°');
});

it('6-4 凸透鏡焦距內、焦點、焦距外的五種成像狀態', async () => {
  window.location.hash = '#/preview/6-4/2';
  render(<App />);
  const user = setupUser();
  const reading = screen.getByRole('status', { name: '實驗結果' });
  for (const [distance, result] of [
    ['30', '另一側 15 公分，倒立實像，像高是物高的 0.5 倍'],
    ['20', '另一側 20 公分，倒立實像，像高是物高的 1 倍'],
    ['15', '另一側 30 公分，倒立實像，像高是物高的 2 倍'],
    ['10', '出射光平行，有限距離內無法成像'],
    ['5', '同側 10 公分，正立虛像，像高是物高的 2 倍'],
  ]) {
    await user.click(button(distance));
    expect(reading).toHaveTextContent(result);
    expect(screen.getByRole('img').innerHTML).not.toMatch(/NaN|Infinity/);
  }
});

it('7-2 每秒光子數不改變逸出門檻與動能上限', () => {
  window.location.hash = '#/preview/7-2/4';
  render(<App />);
  const reading = screen.getByRole('status', { name: '實驗結果' });
  changeSlider('每秒入射光子數', 5);
  expect(reading).toHaveTextContent('沒有電子逸出');
  changeSlider('單顆光子能量', 3);
  expect(reading).toHaveTextContent('剛好達到門檻，最大動能 0 eV');
  changeSlider('單顆光子能量', 5);
  changeSlider('每秒入射光子數', 1);
  expect(reading).toHaveTextContent('電子最大動能 2 eV');
});

it('7-5 平均值每十年減半，時間拉回時沿用同一批核，換樣本才重抽', async () => {
  window.location.hash = '#/preview/7-5/3';
  const random = vi.spyOn(Math, 'random').mockReturnValue(0.4);
  render(<App />);
  const reading = screen.getByRole('status', { name: '實驗結果' });
  expect(reading).toHaveTextContent('平均剩下 32 個，這次剩下 64 個');
  changeSlider('經過時間', 20);
  expect(reading).toHaveTextContent('平均剩下 16 個，這次剩下 0 個');
  random.mockReturnValue(0.75);
  changeSlider('經過時間', 10);
  expect(reading).toHaveTextContent('這次剩下 64 個');
  await setupUser().click(button('換一批原子核'));
  expect(reading).toHaveTextContent('這次剩下 0 個');
  changeSlider('經過時間', 0);
  expect(reading).toHaveTextContent('平均剩下 64 個，這次剩下 64 個');
});
