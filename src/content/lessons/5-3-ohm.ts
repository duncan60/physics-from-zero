// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-3',
  title: '電壓、電阻與歐姆定律',
  steps: [
    {
      kind: 'concept',
      id: 'law',
      title: '電流有多大？',
      body: ['電阻表示元件阻礙電流的程度，單位是歐姆（Ω）。對溫度固定的歐姆電阻，電壓 = 電流 × 電阻。', '電壓用 V、電流用 A、電阻用 Ω。把電壓除以電阻，就得到電流。'],
    },
    {
      kind: 'sim',
      id: 'ohm',
      sim: 'ohm',
      prompt: '接通開關，把電壓從 6 V 調到 12 V。接著固定電壓，把電阻加倍。觀察電流表的指針。',
    },
    {
      kind: 'formula',
      id: 'current',
      prompt: '把 6 Ω 的電阻接在 12 V 電源上，通電 5 秒。穩定電流是多少？',
      tiles: ['6', '×', '5', '12', '÷'],
      accepted: [['12', '÷', '6']],
      wrongForms: [
        { tokens: ['6', '÷', '12'], feedback: '電阻和電壓都找對了。固定電阻時，電壓越大，電流也越大。要讓結果跟著電壓增加，哪個數該放在除號前面？' },
        { tokens: ['12', '×', '6'], feedback: '電壓和電阻都找對了。固定電壓時，電阻越大電流越小。用乘法，算出來的電流會跟著變小嗎？' },
      ],
      answer: 2,
      unit: 'A',
      wrongAnswers: [
        { value: 10, feedback: '你算到 5 秒內通過的電荷量。電流的單位是每秒幾庫侖，要把這些電荷分成幾份？' },
      ],
      explanation: '電流 = 電壓 ÷ 電阻 = 12 ÷ 6 = 2 A。通電多久會影響累積電荷量。',
      guide: [
        {
          kind: 'number',
          id: 'per',
          prompt: '電阻是 6 Ω，若電流是 1 A，兩端需要幾伏特？',
          answer: 6,
          unit: 'V',
          explanation: '每增加 6 V 就多 1 A。原題有幾份 6 V？',
        },
      ],
    },
    {
      kind: 'table',
      id: 'vary',
      prompt: '電阻固定為 4 Ω。分別調整兩端電壓，填出電流。',
      columns: ['甲', '乙', '丙'],
      rows: [
        { label: '電壓（V）', cells: ['4', '8', '12'] },
        { label: '電流（A）', cells: ['1', { answer: 2 }, { answer: 3 }] },
      ],
      retryHint: '把每一欄的電壓除以電阻。',
      explanation: '電壓加倍，電流也加倍。電壓變三倍，電流就變三倍。',
    },
    {
      kind: 'number',
      id: 'resistance',
      prompt: '另一個電阻兩端電壓是 9 V，通過的電流是 0.5 A。電阻是多少？',
      answer: 18,
      unit: 'Ω',
      wrongAnswers: [
        { value: 4.5, feedback: '你把電壓和電流相乘了。試著把 4.5 Ω 乘回 0.5 A，能得到原來的 9 V 嗎？' },
      ],
      explanation: '電阻 = 電壓 ÷ 電流 = 9 ÷ 0.5 = 18 Ω。',
    },
    {
      kind: 'choice',
      id: 'scale',
      prompt: '電壓和電阻同時加倍，電流會怎麼變？',
      options: [
        { id: 'double', label: '也跟著變成兩倍', feedback: '電壓加倍確實會使電流加倍，前提是電阻不變。接著讓電阻也加倍，電流又會怎麼變？' },
        { id: 'same', label: '維持原值' },
        { id: 'quarter', label: '變成原來的四分之一', feedback: '電阻加倍確實會讓電流減半。再把分子上的電壓也加倍，電流會繼續減少嗎？' },
      ],
      answer: 'same',
      explanation: '電壓和電阻的比值沒變，電流也沒變。',
      guide: [
        {
          kind: 'number',
          id: 'try',
          prompt: '先用 4 V 和 2 Ω 試算，電流是多少？',
          answer: 2,
          unit: 'A',
          explanation: '再算 8 V 除以 4 Ω，比較兩次的結果。',
        },
        { kind: 'concept', id: 'scale-idea', title: '只改一個條件試試', body: ['先讓電壓加倍，保留原來的電阻。接著把電阻也加倍。把這兩次變化接起來，跟一開始的電流比較。'] },
      ],
    },
  ],
};

export default lesson;
