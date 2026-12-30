// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-6',
  title: '比熱與熱量',
  steps: [
    {
      kind: 'choice', id: 'cups',
      prompt: '兩杯水都從 20°C 開始，甲有 100 公克，乙有 200 公克。兩杯水各吸收相同熱量，都沒沸騰，哪杯升溫比較多？',
      options: [
        { id: 'small', label: '甲杯' },
        { id: 'large', label: '乙杯，因為水比較多', feedback: '乙杯確實有更多水要加熱。相同的熱量分給更多水，每一公克分得更多還是更少？' },
        { id: 'equal', label: '一樣多，因為吸收的熱量相同', feedback: '吸收的總量一樣。想像把乙杯分成兩份各 100 公克，每份能拿到和甲杯一樣多的熱量嗎？' },
      ],
      answer: 'small',
      explanation: '相同的熱量分給比較少的水，每一公克分到的能量就多。兩杯都是水，甲杯升溫較多。',
    },
    {
      kind: 'concept', id: 'per-gram', title: '先把 1 公克加熱 1°C',
      body: [
        '讓單位質量的物質升高 1°C 所需的熱量叫比熱。這裡水的比熱取每公克每度 4.2 J。',
        '物態不變、比熱可當成固定時，吸收的熱量 = 質量 × 比熱 × 升高的溫度。用公克計算，溫度要用前後的差。',
      ],
    },
    {
      kind: 'number', id: 'change',
      prompt: '杯裡的水從 18°C 加熱到 26°C。要代入公式的升溫是多少？',
      answer: 8, unit: '°C',
      wrongAnswers: [
        { value: 26, feedback: '這是最後的讀數。加熱前，溫度計的刻度是從零開始嗎？' },
        { value: 44, feedback: '兩個讀數都找對了。想想 1-3 算速度的變化時，前後兩個數字怎麼用？' },
      ],
      explanation: '升高的溫度是 26 − 18 = 8°C。算吸熱要看溫度改變了多少。',
      guide: [
        { kind: 'number', id: 'to-twenty', prompt: '先從 18°C 到 20°C，這一小段上升幾度？', unit: '°C', answer: 2, explanation: '20 − 18 = 2°C。再補上從 20°C 到 26°C 的那一段。' },
      ],
    },
    {
      kind: 'formula', id: 'water',
      prompt: '有 50 公克的水，從 18°C 升到 26°C，升高了 8°C。水的比熱取每公克每度 4.2 J。水吸收了多少熱量？',
      tiles: ['26', '×', '8', '4.2', '+', '50', '×'],
      accepted: [['50', '×', '4.2', '×', '8']],
      wrongForms: [
        { tokens: ['50', '×', '4.2', '×', '26'], feedback: '質量和比熱都選對了。26 是最後溫度，哪一塊才是水升高的溫度？' },
        { tokens: ['50', '×', '4.2'], feedback: '你算出了整杯水每升高一度所需的熱量。這次升了幾度？' },
      ],
      answer: 1680, unit: 'J',
      wrongAnswers: [
        { value: 210, feedback: '這是 50 公克的水增加一度要吸收的熱量。再看看總共增加幾度。' },
        { value: 168, feedback: '試著估算，50 × 4 已經有 200，還要再乘上升高的度數。檢查一下小數點。' },
      ],
      explanation: '每升高 1°C 要 50 × 4.2 = 210 J。升高 8°C 就吸收 210 × 8 = 1680 J。',
      guide: [
        { kind: 'number', id: 'one-degree', prompt: '每公克水升高 1°C 要 4.2 J。50 公克水升高 1°C 要幾焦耳？', unit: 'J', answer: 210, explanation: '50 × 4.2 = 210 J。把相同的份量累加到指定的升溫。' },
      ],
    },
    {
      kind: 'table', id: 'compare',
      prompt: '甲杯的水升高 2°C 需要 420 J。乙杯的水量是甲杯的兩倍，升溫相同。丙杯跟甲杯水量相同，升溫是甲杯的兩倍。填出吸收的熱量。',
      columns: ['甲', '乙', '丙'],
      rows: [
        { label: '質量（公克）', cells: ['50', '100', '50'] },
        { label: '升溫（°C）', cells: ['2', '2', '4'] },
        { label: '吸熱（J）', cells: ['420', { answer: 840 }, { answer: 840 }] },
      ],
      retryHint: '和甲杯比較，每次只有一項變成兩倍，比熱沒有變。',
      explanation: '同一種物質，升溫相同，質量加倍就需要兩倍熱量。質量相同，升溫加倍也需要兩倍熱量。乙、丙都吸收了 840 J。',
    },
    {
      kind: 'choice', id: 'materials',
      prompt: '水和鋁塊的質量相同，各吸收相同熱量，都沒有改變物態。每公克升溫一度，水要 4.2 J，鋁只要 0.9 J。誰升溫較多？',
      options: [
        { id: 'water', label: '水，因為水的比熱大', feedback: '水的比熱大，代表每升高一度要花更多能量。手上只有同樣多的能量，能升高的度數會比較多嗎？' },
        { id: 'metal', label: '鋁塊' },
        { id: 'same', label: '兩者升溫相同，因為質量相同', feedback: '質量確實相同。每公克升高一度，兩者需要的熱量一樣嗎？' },
      ],
      answer: 'metal',
      explanation: '相同質量的鋁塊每升高一度需要的熱量較少，所以吸收相同熱量，鋁塊的升溫比較多。',
    },
  ],
};

export default lesson;
