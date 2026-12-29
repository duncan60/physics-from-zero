// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-2',
  title: '頻率、週期與波速',
  steps: [
    {
      kind: 'concept', id: 'cycle', title: '只盯著紅點看',
      body: [
        '從紅點到達最高處開始計時。它往下、再回到最高處，才算完成一次振動。完成一次花的時間叫週期。',
        '每秒完成幾次振動，就是頻率。每秒振動 3 次，頻率就是 3 赫茲（Hz）。',
      ],
    },
    {
      kind: 'number', id: 'count',
      prompt: '小安用碼錶計時，紅點在 4 秒內剛好完成 8 次振動。頻率是多少？',
      answer: 2, unit: 'Hz',
      wrongAnswers: [
        { value: 8, feedback: '你數對了總次數。這是幾秒內累積的次數？' },
        { value: 0.5, feedback: '你把時間分給每次振動，算出了週期。現在要把振動次數分給每一秒。' },
      ],
      explanation: '8 次 ÷ 4 秒 = 每秒 2 次，頻率是 2 Hz。',
      guide: [
        { kind: 'number', id: 'two-seconds', prompt: '振動的快慢不變。4 秒完成 8 次，那麼一半的時間能完成幾次？', unit: '次', answer: 4, explanation: '2 秒完成 4 次。再把時間和次數一起減半，就知道每秒幾次。' },
      ],
    },
    {
      kind: 'number', id: 'period',
      prompt: '紅點每秒完成 2 次振動。一次振動花幾秒？',
      answer: 0.5, unit: '秒',
      wrongAnswers: [{ value: 2, feedback: '2 是每秒的次數。兩次振動總共只花一秒，一次會超過一秒嗎？' }],
      explanation: '1 秒分成兩份，週期是 1 ÷ 2 = 0.5 秒。用秒和 Hz 時，週期和頻率互為倒數。',
    },
    {
      kind: 'concept', id: 'advance', title: '換成跟著一個波峰跑',
      body: [
        '每過一個週期，原來的波峰就前進一個波長，後面的波峰剛好補上來。',
        '一秒內，頻率有幾赫茲，波峰就走了幾個波長。所以波速 = 頻率 × 波長。波長用公尺，波速就是公尺/秒。',
      ],
    },
    {
      kind: 'formula', id: 'speed',
      prompt: '繩上的紅點每秒振動 4 次，繩波的波長是 3 公尺。小安觀察了 5 秒。波峰每秒前進幾公尺？',
      tiles: ['5', '÷', '3', '×', '4'],
      accepted: [['4', '×', '3']],
      wrongForms: [
        { tokens: ['5', '×', '4'], feedback: '這樣會得到整段時間的振動次數。每次振動，波峰又向前走了多遠？' },
        { tokens: ['5', '×', '3'], feedback: '3 公尺是一個波長。要知道一秒走幾個波長，應看觀察秒數還是頻率？' },
      ],
      answer: 12, unit: '公尺/秒',
      wrongAnswers: [{ value: 60, feedback: '你算了整段路。題目只問一秒鐘走的距離。' }],
      explanation: '一秒走 4 個波長，每個 3 公尺，所以波速是 4 × 3 = 12 公尺/秒。觀察久一點也不會改變波速。',
      guide: [
        { kind: 'number', id: 'two-waves', prompt: '先走兩個波長。每個波長 3 公尺，兩個加起來有多遠？', unit: '公尺', answer: 6, explanation: '兩個波長有 6 公尺。再看看一秒內要走幾個波長。' },
      ],
    },
    {
      kind: 'table', id: 'fixed-speed',
      prompt: '同一條繩子，鬆緊不變，波速固定為 12 公尺/秒。改變抖動的快慢，填出每次的波長。',
      columns: ['甲', '乙', '丙'],
      rows: [
        { label: '頻率（Hz）', cells: ['2', '3', '6'] },
        { label: '波長（公尺）', cells: ['6', { answer: 4 }, { answer: 2 }] },
      ],
      retryHint: '每欄上下兩格相乘，都要得到同一個波速。',
      explanation: '波長 = 波速 ÷ 頻率。12 ÷ 3 = 4 公尺，12 ÷ 6 = 2 公尺。波速固定時，振動越快，相鄰波峰就越靠近。',
    },
    {
      kind: 'choice', id: 'faster-hand',
      prompt: '同一條繩子上，波速固定。手每秒抖動的次數變成原來的兩倍。哪一項跟著改變？',
      options: [
        { id: 'longer', label: '波長變成兩倍', feedback: '頻率已經加倍。如果波長也加倍，兩者相乘還會得到原來的波速嗎？' },
        { id: 'shorter', label: '波長剩一半' },
        { id: 'period', label: '每次振動的時間變成兩倍', feedback: '一秒裡要放進更多次振動，留給每一次的時間會更多嗎？' },
      ],
      answer: 'shorter',
      explanation: '一秒前進的距離不變，卻要排進兩倍數量的波長，每個波長只剩一半。週期也縮短一半。',
    },
  ],
};

export default lesson;
