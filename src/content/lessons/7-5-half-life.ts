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
        { id: 'zero', label: '全部消失，兩次各減一半', feedback: '20 年確實經過兩次減半。第二次要取一半時，起點是原本全部的核，還是第一輪留下的核？' },
        { id: 'quarter', label: '四分之一' },
        { id: 'half', label: '仍然剩二分之一', feedback: '你算到第一個 10 年的結果了。再過 10 年，當時留下的那一批還要經過什麼變化？' },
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
      body: ['半衰期是大量同種放射性原子核平均剩下一半所需的時間。每顆核在下一個半衰期內都有一半機率衰變，無法預測哪顆先衰變。', '經過 n 個半衰期，平均剩下原來的 (1/2)ⁿ。右上角的 n 表示有幾個 1/2 相乘。例如 (1/2)² = 1/2 × 1/2 = 1/4。少量樣本的實際結果可能不同。'],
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
        { value: 40, feedback: '你用上了 8 和 5 年。八分之一描述剩下的比例，從全部開始連續減半，要經過幾次才到八分之一？' },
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
        { kind: 'concept', id: 'elapsed-idea', title: '從次數換成年數', body: ['再減半一次，剩餘比例會變成多少？把從開始到現在的每一段都算進去，最後再乘上每一段的年數。'] },
      ],
    },
    {
      kind: 'choice',
      id: 'last',
      prompt: '只觀察一個尚未衰變的核。等過一個半衰期，哪一種說法正確？',
      options: [
        { id: 'chance', label: '有一半機率仍未衰變' },
        { id: 'split', label: '一定只剩半個原來的原子核', feedback: '大量原子核平均會剩下一半。只追蹤一顆時，能把它切成一半來表示衰變的機率嗎？' },
        { id: 'sure', label: '等滿半衰期就必定衰變', feedback: '半衰期描述整批原子核的統計規律。若能預告每一顆都在這一刻衰變，整批還會剩下一半嗎？' },
      ],
      answer: 'chance',
      explanation: '每顆核都有一半機率還沒衰變。小樣本可能明顯偏離平均值。',
    },
  ],
};

export default lesson;
