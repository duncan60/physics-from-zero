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
        { tokens: ['12', '÷', '2'], feedback: '電壓是每庫侖轉換的能量，電流是每秒通過的庫侖數。怎麼用它們算出每秒轉換的能量？' },
      ],
      answer: 24,
      unit: 'W',
      wrongAnswers: [
        { value: 120, feedback: '這是五秒的總能量，功率只看每秒。' },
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
        { value: 24, feedback: '這是一秒的能量，總共運轉幾秒？' },
      ],
      explanation: '能量 = 功率 × 時間，所以是 24 × 5 = 120 J。',
    },
    {
      kind: 'concept',
      id: 'bill',
      title: '電費單上的一度電',
      body: ['1 千瓦（kW）= 1000 W。功率 1 kW 的電器使用一小時，消耗 1 千瓦小時（kWh），俗稱一度電。', '同樣都用一小時，電功率較大的電器耗電較多。比較不同使用時間時，要把時間一起乘進去。'],
    },
    {
      kind: 'number',
      id: 'kwh',
      prompt: '500 W 的電暖器以固定功率運轉 6 小時，耗電幾度？',
      answer: 3,
      unit: '度',
      wrongAnswers: [
        { value: 3000, feedback: '這個數的單位是瓦小時，要換成千瓦小時。' },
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
      kind: 'choice',
      id: 'cost',
      prompt: '甲電器 2 kW 用半小時，乙電器 0.5 kW 用 2 小時。哪一個消耗的電能較多？',
      options: [
        { id: 'tie', label: '兩個一樣多' },
        { id: 'a', label: '甲，因為功率比較大', feedback: '甲消耗電能較快，但用了多久？' },
        { id: 'b', label: '乙，因為開的時間比較長', feedback: '乙用得久，但每小時用幾度？' },
      ],
      answer: 'tie',
      explanation: '甲用 2 × 0.5 = 1 度，乙也用 0.5 × 2 = 1 度。',
    },
  ],
};

export default lesson;
