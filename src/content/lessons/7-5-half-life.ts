// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-5',
  title: '半衰期與機率',
  steps: [
    {
      kind: 'choice',
      id: 'half',
      prompt: '大量同種放射性原子核平均剩下一半所需的時間，叫半衰期。某種核的半衰期是 10 年，20 年後原來的核大約還剩多少比例？',
      options: [
        { id: 'zero', label: '全部消失，兩次各減一半', feedback: '第二次減半的起點是最初的數量，還是當時剩下的數量？' },
        { id: 'quarter', label: '四分之一' },
        { id: 'half', label: '仍然剩二分之一', feedback: '過了第一段 10 年，剩下的原子核仍然有機會衰變。' },
      ],
      answer: 'quarter',
      explanation: '第一個半衰期後平均剩一半，第二個半衰期後平均剩下一半的一半。',
      guide: [
        {
          kind: 'number',
          id: 'start',
          prompt: '如果一開始用 100 格代表全部，第一次減半後有幾格？',
          answer: 50,
          unit: '格',
          explanation: '下一次只讓剩下的格子再減半。',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'probability',
      title: '哪一顆會先衰變？',
      body: ['對每個尚未衰變的核來說，下一個半衰期內衰變的機率都是一半。不能預告某一顆究竟何時衰變。', '經過 n 個半衰期，平均剩下原來的 (1/2)ⁿ。右上角的 n 表示有幾個 1/2 相乘。例如 (1/2)² = 1/2 × 1/2 = 1/4。少量樣本的實際結果可能不同。'],
    },
    {
      kind: 'sim',
      id: 'half-life',
      sim: 'half-life',
      prompt: '每格代表一個初始原子核。拖動時間，看看每隔 10 年平均還剩幾個。比較整體趨勢和一次隨機模擬的結果。',
    },
    {
      kind: 'table',
      id: 'sample',
      prompt: '某種核每 3 天約剩一半。起初有 8000 個，依照平均值填表。',
      columns: ['開始', '第 3 天', '第 6 天'],
      rows: [
        { label: '剩下的核', cells: ['8000', { answer: 4000 }, { answer: 2000 }] },
      ],
      retryHint: '從左到右，每次都取上一格的一半。',
      explanation: '3 天後約 4000 個，6 天後約 2000 個。',
    },
    {
      kind: 'number',
      id: 'elapsed',
      prompt: '某樣本原本有大量相同的放射性核，現在只剩最初的八分之一。半衰期為 5 年，估計經過幾年？',
      answer: 15,
      unit: '年',
      wrongAnswers: [
        { value: 40, feedback: '八分之一表示剩餘比例。逐次除以二，看看要除幾次。' },
      ],
      explanation: '從全部到一半、四分之一、八分之一，經過三個半衰期，共 3 × 5 = 15 年。',
      guide: [
        {
          kind: 'number',
          id: 'quarters',
          prompt: '從全部變成四分之一，經過幾次減半？',
          answer: 2,
          unit: '次',
          explanation: '從四分之一再過一段就到八分之一。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'last',
      prompt: '只觀察一個尚未衰變的核。等過一個半衰期，哪一種說法正確？',
      options: [
        { id: 'chance', label: '有一半機率仍未衰變' },
        { id: 'split', label: '一定只剩半個原來的原子核', feedback: '一顆核要看有沒有發生衰變。減半描述的是大量核的統計趨勢。' },
        { id: 'sure', label: '等滿半衰期就必定衰變', feedback: '半衰期是大量樣本的統計量，能當成某一顆的倒數計時器嗎？' },
      ],
      answer: 'chance',
      explanation: '每顆核都有一半機率還沒衰變。小樣本可能明顯偏離平均值。',
    },
  ],
};

export default lesson;
