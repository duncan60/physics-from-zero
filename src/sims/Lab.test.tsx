import { RaysSim } from './OpticsSims';
import { MixWaterSim } from './MixWaterSim';
import { PhotonsSim } from './ModernSims';
import { LightClockSim, NetForceSim } from './MotionSims';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { EnergyDropSim } from './EnergyDropSim';
import { RopeWaveSim } from './RopeWaveSim';
import { HalfLifeSim } from './ModernSims';
import { BusBallSim } from './BusBallSim';
import { OhmSim } from './CircuitSims';

const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
const advance = (ms: number) => act(() => { vi.advanceTimersByTime(ms); });
const reading = () => screen.getByRole('img').getAttribute('aria-label');

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('自由落下播放到一半只走了四分之一，暫停和手動定位會保留能量總和', () => {
  vi.useFakeTimers();
  render(<EnergyDropSim />);
  click('放手落下');
  advance(2016);
  click('暫停');
  const halfway = reading();
  expect(halfway).toContain('離地 3.75 公尺，重力位能 37.5 J，動能 12.5 J，力學能 50 J');
  advance(3000);
  expect(reading()).toBe(halfway);
  click('放手落下');
  fireEvent.change(screen.getByRole('slider'), { target: { value: '4' } });
  advance(2000);
  expect(reading()).toContain('離地 1 公尺');
  click('放手落下');
  advance(1000);
  expect(reading()).toContain('離地 0 公尺');
  click('再播一次');
  expect(reading()).toContain('離地 5 公尺');
});

it('繩波可以播放、暫停、回到起點，換波長不會重設所選時間', () => {
  vi.useFakeTimers();
  render(<RopeWaveSim />);
  click('播放繩波');
  advance(512);
  click('暫停');
  expect(reading()).toContain('中線上');
  click('1 公尺');
  expect(reading()).toContain('中線下方 3 公分');
  click('回到起點');
  expect(reading()).toContain('中線上方 3 公分');
});

it('半衰期每過一秒顯示十年後的狀態，回到起點仍用原來的樣本', () => {
  vi.useFakeTimers();
  render(<HalfLifeSim />);
  const first = reading();
  click('播放衰變');
  advance(1100);
  expect(reading()).toContain('經過 20 年，平均剩下 16 個');
  click('回到起點');
  click('播放衰變');
  advance(1100);
  expect(reading()).toBe(first);
});

it('公車暫停時不會跳過煞車時機', () => {
  vi.useFakeTimers();
  render(<BusBallSim />);
  click('丟球');
  advance(512);
  click('暫停動畫');
  advance(2000);
  expect(screen.getByRole('status')).toBeEmptyDOMElement();
  click('急煞車');
  click('播放動畫');
  advance(800);
  expect(screen.getByRole('status')).toHaveTextContent('落在你前方 1.0 公尺');
});

it('點圖上的開關和按控制鈕會切換同一個回路', () => {
  render(<OhmSim />);
  fireEvent.click(screen.getByRole('img').querySelector('.switch-arm')!);
  expect(reading()).toContain('1 A');
  click('斷開開關');
  expect(reading()).toContain('0 A');
});

it('減少動態效果時可直接看終點，仍能手動選擇中間狀態', () => {
  vi.stubGlobal('matchMedia', () => ({ matches: true }));
  render(<EnergyDropSim />);
  click('查看終點');
  expect(reading()).toContain('離地 0 公尺');
  fireEvent.change(screen.getByRole('slider'), { target: { value: '2.5' } });
  expect(reading()).toContain('重力位能 25 J，動能 25 J');
});

const slide = (name: string, value: number) => fireEvent.change(screen.getByRole('slider', { name }), { target: { value } });

it('切換水到空氣只翻轉光路，越過臨界角時全反射', () => {
  const { container } = render(<RaysSim mode="refraction"/>);
  const rays = container.querySelector('.ray-paths');
  expect(rays).toHaveAttribute('transform', 'translate(160 140)');
  click('水到空氣');
  expect(screen.getByText('水')).toHaveAttribute('y', '263');
  expect(screen.getByText('空氣')).toHaveAttribute('y', '25');
  expect(rays).toHaveAttribute('transform', 'translate(160 140) scale(1 -1)');
  slide('入射角', 48);
  expect(reading()).toContain('折射角');
  slide('入射角', 49);
  expect(reading()).toContain('全反射，反射角 49°');
  click('空氣到水');
  expect(reading()).toContain('折射角');
});

it('光子數改變能逸出的電子數，單顆能量決定門檻與動能', () => {
  const { container } = render(<PhotonsSim/>);
  slide('每秒入射光子數', 5);
  expect(container.querySelectorAll('.photoelectron')).toHaveLength(0);
  slide('單顆光子能量', 3);
  expect(container.querySelectorAll('.photoelectron')).toHaveLength(5);
  expect(container.querySelectorAll('.emission')).toHaveLength(0);
  slide('單顆光子能量', 5);
  expect(container.querySelectorAll('.emission')).toHaveLength(5);
  slide('每秒入射光子數', 1);
  expect(container.querySelectorAll('.emission')).toHaveLength(1);
  expect(reading()).toContain('最大動能 2 eV');
});

it('混合後的溫度以兩份質量加權，最大水量不溢出', () => {
  render(<MixWaterSim/>);
  slide('冷水質量', 300);
  expect(reading()).toContain('混合後 400 公克，35°C');
  slide('熱水質量', 400);
  expect(reading()).toContain('約54.3°C');
  slide('冷水質量', 400);
  expect(reading()).toContain('混合後 800 公克，50°C');
});

it('推車的合力決定加速度與位移，改變力會回到起點', () => {
  vi.useFakeTimers();
  render(<NetForceSim/>);
  expect(reading()).toContain('向右 1 公尺/秒²');
  slide('向左推力', 20);
  expect(reading()).toContain('合力 0 N');
  slide('向左推力', 30);
  slide('向右推力', 0);
  click('推車 2 秒');
  advance(2200);
  expect(reading()).toContain('位移 -6.00 公尺');
  slide('向左推力', 0);
  expect(reading()).toContain('位移 0.00 公尺');
});

it('光鐘在 0.6 倍光速時的時間比為 1.25，靜止時相同', () => {
  vi.useFakeTimers();
  render(<LightClockSim/>);
  click('60%');
  click('播放一拍');
  advance(2600);
  expect(screen.getByText('1.25 秒')).toBeVisible();
  expect(screen.getByText('1.00 秒')).toBeVisible();
  click('0%');
  expect(reading()).toContain('地球量到約 1 秒');
});
