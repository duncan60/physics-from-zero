// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { StationReview } from '../../lib/types';

const review: StationReview = {
  stationId: 7,
  points: [
    '質子數決定元素，質子和中子的總數是質量數。改變電子數可形成離子。',
    '單顆光子的能量隨頻率增加。原子吸收或放出的光子能量與能階差有關。',
    '放射性衰變具有隨機性。大量相同的放射性核每過一個半衰期約剩一半。',
    '核分裂與核融合都要遵守能量守恆。靜止質量差可對應到釋出的能量。',
    '慣性觀察者測得相同的真空光速，對同一段過程量得的時間可能不同。',
  ],
  formulas: [
    { name: '核子數', formula: '質量數 = 質子數 + 中子數' },
    { name: '光子能量', formula: '單顆光子能量 = 普朗克常數 × 頻率' },
    { name: '光電效應', formula: '達到門檻後，逸出電子最大動能 = 光子能量 − 逸出功' },
    { name: '能階躍遷', formula: '一次放出一顆光子時，光子能量 = 初始能量 − 最後能量' },
    { name: '放射性衰變', formula: '每過一個半衰期，平均剩餘量就除以 2。經過 n 個半衰期，平均剩餘量 = 初始量 × (1/2)ⁿ' },
    { name: '靜止能量', formula: 'E = m × c²，c 是真空光速' },
  ],
  traps: [
    { wrong: '多一個電子就變成另一種元素。', right: '只有改變質子數才會改變元素種類。' },
    { wrong: '把光調亮，單顆光子的能量一定增加。', right: '頻率固定時，增加光子數可以變亮，每顆光子的能量不變。' },
    { wrong: '經過兩個半衰期就全部衰變了。', right: '第二次減半是從剩下的一半開始，平均還有四分之一。' },
    { wrong: '高速飛行時自己會覺得心跳變慢。', right: '在自己靜止的參考系中，自己的鐘照常走。' },
  ],
  steps: [
    {
      kind: 'number',
      id: 'oxygen',
      prompt: '氧 18 有 8 個質子，得到兩個額外電子後，核內有幾個中子？',
      answer: 10,
      unit: '個',
      wrongAnswers: [
        { value: 12, feedback: '電子在原子核外，不計入質量數。' },
      ],
      explanation: '18 − 8 = 10。核外電子數的變化不改變中子數。',
    },
    {
      kind: 'number',
      id: 'emit',
      prompt: '一個原子從 9 eV 降到 3 eV，只放出一顆光子。光子帶多少能量？',
      answer: 6,
      unit: 'eV',
      wrongAnswers: [
        { value: 9, feedback: '原子還保留 3 eV。' },
      ],
      explanation: '9 − 3 = 6 eV，原子仍在激發態。',
    },
    {
      kind: 'number',
      id: 'electron',
      prompt: '上題的 6 eV 光子被金屬中的電子吸收，逸出功是 2.5 eV。逸出電子的最大動能是多少？',
      answer: 3.5,
      unit: 'eV',
      wrongAnswers: [
        { value: 8.5, feedback: '離開金屬需要付出能量。' },
      ],
      explanation: '用光子能量減去逸出功，6 − 2.5 = 3.5 eV。',
      guide: [
        {
          kind: 'concept',
          id: 'budget',
          title: '能量怎麼分配？',
          body: ['把光子帶來的能量分成兩份，一份用來離開金屬，另一份最多可以全部變成動能。'],
        },
      ],
    },
    {
      kind: 'choice',
      id: 'alpha',
      prompt: '一個原子核衰變後，原子序減少 2、質量數減少 4。最符合哪一種衰變？',
      options: [
        { id: 'beta', label: '一次 β 負衰變', feedback: '這種衰變不會讓核子總數改變。' },
        { id: 'alpha', label: '一次 α 衰變' },
        { id: 'gamma', label: '單純放出 γ 射線', feedback: '光子會帶走兩個質子和兩個中子嗎？' },
      ],
      answer: 'alpha',
      explanation: '放出的氦核帶走兩個質子和兩個中子。',
    },
    {
      kind: 'number',
      id: 'half',
      prompt: '某種放射性核的半衰期是 4 天。初始有 16000 個，12 天後平均剩幾個原來的核？',
      answer: 2000,
      unit: '個',
      wrongAnswers: [
        { value: 4000, feedback: '這是經過兩段半衰期的結果。' },
      ],
      explanation: '12 天包含三段半衰期，16000 依次減半為 8000、4000、2000。',
      guide: [
        {
          kind: 'number',
          id: 'periods',
          prompt: '每段 4 天，12 天可以分成幾段？',
          answer: 3,
          unit: '段',
          explanation: '每過一段，就把當時的數量除以二。',
        },
      ],
    },
    {
      kind: 'match',
      id: 'change',
      prompt: '找出每一種變化對應的過程。',
      pairs: [
        { left: '較輕的核結合', right: '核融合' },
        { left: '重核分成較輕的核', right: '核分裂' },
        { left: '中性原子失去電子', right: '形成正離子' },
      ],
      explanation: '前兩者改變原子核，最後一項只改變核外電子數。',
    },
    {
      kind: 'choice',
      id: 'clock',
      prompt: '太空船以一半光速向太陽等速直線飛行。船員用船上的尺和鐘測量迎面而來的陽光。光在真空中走了船上計時的 0.1 秒，船員量到光走了多遠？真空光速取每秒 30 萬公里。',
      options: [
        { id: 'same', label: '3 萬公里' },
        { id: 'fast', label: '4.5 萬公里', feedback: '頻率可能因相對運動而變，真空中的光速也會跟著變嗎？' },
        { id: 'slow', label: '1.5 萬公里', feedback: '要用船上測得的光速乘上船上計時的時間。' },
      ],
      answer: 'same',
      explanation: '船員量到的真空光速仍是每秒 30 萬公里。用第 1 站的等速運動關係，距離 = 速率 × 時間 = 30 萬 × 0.1 = 3 萬公里。',
    },
  ],
};

export default review;
