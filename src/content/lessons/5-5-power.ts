// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-5',
  title: '電功率與電費',
  steps: [
    {
      kind: 'concept',
      id: 'watts',
      title: '從電荷算到每秒的能量',
      body: ['電壓表示每庫侖的能量差，電流表示每秒通過幾庫侖。兩者相乘，就得到每秒轉換的能量。', '直流用電器的電功率（W）= 電壓（V）× 電流（A）。1 W 就是每秒 1 J。'],
    },
    {
      kind: 'formula',
      id: 'fan',
      prompt: '一台直流小風扇接上 12 V 電源，電流為 2 A，運轉 5 秒。輸入功率有多少？',
      tiles: ['5', '2', '÷', '12', '×'],
      accepted: [['12', '×', '2']],
      wrongForms: [
        { tokens: ['12', '÷', '2'], feedback: '電壓是每庫侖的能量，電流是每秒通過的電荷量。每秒有 2 份能量，該用乘法還是除法？' },
      ],
      answer: 24,
      unit: 'W',
      wrongAnswers: [
        { value: 120, feedback: '120 J 是風扇運轉 5 秒消耗的總能量。要知道每秒轉換幾焦耳，還要怎麼分？' },
      ],
      explanation: '每庫侖提供 12 J，每秒有 2 C 通過，所以每秒轉換 24 J。',
      guide: [
        {
          kind: 'number',
          id: 'charge',
          prompt: '電壓為 12 V，通過 1 C 會提供幾焦耳？',
          answer: 12,
          unit: 'J',
          explanation: '一秒有兩份這樣的能量。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'energy',
      prompt: '風扇維持 24 W 運轉 5 秒，共消耗多少電能？',
      answer: 120,
      unit: 'J',
      wrongAnswers: [
        { value: 24, feedback: '24 J 是風扇每秒消耗的能量。運轉時間有幾秒，就要累計幾份？' },
      ],
      explanation: '能量 = 功率 × 時間，所以是 24 × 5 = 120 J。',
    },
    {
      kind: 'concept',
      id: 'bill',
      title: '電費單上的一度電',
      body: ['1 千瓦（kW）= 1000 W。功率 1 kW 的電器使用一小時，消耗 1 千瓦小時（kWh），俗稱一度電。', '若每度的單價固定，電費 = 用電度數 × 每度單價。先把功率換成千瓦，乘上使用的小時數，就能算出度數。'],
    },
    {
      kind: 'number',
      id: 'kwh',
      prompt: '500 W 的電暖器以固定功率運轉 6 小時，耗電幾度？',
      answer: 3,
      unit: '度',
      wrongAnswers: [
        { value: 3000, feedback: '你算出的 3000 是瓦小時。一度電等於一千瓦小時，這裡有幾個 1000 瓦小時？' },
      ],
      explanation: '500 W 是 0.5 kW，乘 6 小時就是 3 度電。',
      guide: [
        {
          kind: 'number',
          id: 'kw',
          prompt: '500 W 是幾千瓦？',
          answer: 0.5,
          unit: 'kW',
          explanation: '先除以 1000，再乘小時數。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'cost',
      prompt: '一台 800 W 電暖器每天以固定功率運轉 5 小時，連用 3 天。假設每度電 4 元，不計其他費用，這三天要付多少元？',
      answer: 48,
      unit: '元',
      wrongAnswers: [
        { value: 12, feedback: '三天的用電量算對了。電表記的是度數，帳單要收的是元，每一度的單價是多少？' },
        { value: 16, feedback: '16 元是一天的電費。每天使用時間相同，三天要合計幾筆這樣的費用？' },
      ],
      explanation: '800 W = 0.8 kW。三天用掉 0.8 × 5 × 3 = 12 度，電費是 12 × 4 = 48 元。',
      guide: [
        { kind: 'number', id: 'daily-kwh', prompt: '電暖器的功率為 0.8 kW。開 5 小時會用掉幾度電？', answer: 4, unit: '度', explanation: '這是一天的用電量，先把它記下來。' },
        { kind: 'number', id: 'three-days', prompt: '每天用 4 度電，三天一共用幾度？', answer: 12, unit: '度', explanation: '電表顯示的是度數。回到原題，把總度數乘上每度電的單價。' },
      ],
    },
  ],
};

export default lesson;
