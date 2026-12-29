// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-7',
  title: '冷熱水混合',
  steps: [
    {
      kind: 'concept', id: 'balance', title: '把第 3 站的能量守恆拿回來',
      body: [
        '把冷水和熱水倒進隔熱杯，攪拌到整杯同溫。假設水沒有蒸發，杯子不吸熱，也沒有熱傳到外面。',
        '熱水放出的熱量 = 冷水吸收的熱量。這一課都用這個理想情況，水的比熱當成固定。',
      ],
    },
    {
      kind: 'number', id: 'equal',
      prompt: '把 100 公克、20°C 的水和 100 公克、80°C 的水混合。兩邊一樣重，熱水降幾度，冷水就升幾度。最後是幾度？',
      answer: 50, unit: '°C',
      wrongAnswers: [
        { value: 30, feedback: '一邊要改變的度數算對了。冷水從幾度開始升溫？' },
        { value: 100, feedback: '你把兩個讀數相加了。沒有再加熱，混合後的水會比原來最熱的水還熱嗎？' },
      ],
      explanation: '兩份水的質量和比熱都一樣，溫差 60°C 平分，每份改變 30°C。20 + 30 和 80 − 30 都到達 50°C。',
      guide: [
        { kind: 'number', id: 'gap', prompt: '先算熱水和冷水一開始相差幾度。熱水 80°C，冷水 20°C。', answer: 60, unit: '°C', explanation: '中間相差 60°C。兩份水各走一半，再從冷水的起點往上算。' },
      ],
    },
    {
      kind: 'sim', id: 'mix', sim: 'mix-water',
      prompt: '冷水固定 100 公克、20°C，熱水是 80°C。調整熱水的質量，觀察混合溫度。熱水加倍時，哪一邊的溫度改變得比較少？',
    },
    {
      kind: 'choice', id: 'more-cold',
      prompt: '這次換成 300 公克的冷水和 100 公克的熱水。冷水 20°C、熱水 80°C。混合溫度在哪裡？',
      options: [
        { id: 'middle', label: '正好 50°C，兩個溫度取平均', feedback: '各一杯一樣重的水可以這樣算。這次冷水和熱水各有幾份？' },
        { id: 'cool', label: '在 20°C 和 50°C 之間' },
        { id: 'warm', label: '在 50°C 和 80°C 之間', feedback: '熱水確實比較熱，但只有一份。它放出的熱量要分給幾份冷水？' },
      ],
      answer: 'cool',
      explanation: '冷水的質量是熱水的三倍。交換同樣多的熱量，冷水升高的度數只有熱水降低度數的三分之一，最後更接近冷水的溫度。',
    },
    {
      kind: 'number', id: 'check',
      prompt: '接著驗算。300 公克的冷水從 20°C 升到 35°C，升了 15°C。要提供這些熱量，100 公克的熱水要降低幾度？',
      answer: 45, unit: '°C',
      wrongAnswers: [
        { value: 15, feedback: '這是冷水升高的度數。熱水只有冷水的三分之一重，每公克要放出多少倍的熱量？' },
        { value: 35, feedback: '這是最後的溫度。原來熱水有 80°C，要降幾度才到這裡？' },
      ],
      explanation: '熱水要降 3 × 15 = 45°C。80 − 45 = 35°C，和冷水最後的溫度相同。',
      guide: [
        { kind: 'number', id: 'portions', prompt: '把 300 公克的冷水分成每份 100 公克，共幾份？', answer: 3, unit: '份', explanation: '每一份都升了 15°C。這些熱量全都由一份熱水供應。' },
      ],
    },
    {
      kind: 'concept', id: 'weighted', title: '每 100 公克算一票',
      body: [
        '把剛才的水想成四份一樣重的水。三份 20°C，一份 80°C。平均溫度是（20 + 20 + 20 + 80）÷ 4 = 35°C。',
        '相同物質、比熱固定、沒有物態變化，也沒有和外界交換能量時，可以按質量比例算平均。',
      ],
    },
    {
      kind: 'number', id: 'tea',
      prompt: '換一組水。兩份 70°C 的水加上一份 10°C 的水，每份一樣重。混合後溫度是多少？',
      answer: 50, unit: '°C',
      wrongAnswers: [
        { value: 40, feedback: '你可能只算了一份熱水和一份冷水的平均。另一份熱水也要投一票。' },
        { value: 30, feedback: '如果冷水有兩份就會得到這個溫度。再數一次，哪個溫度要寫兩次？' },
      ],
      explanation: '三份一樣重，所以（70 + 70 + 10）÷ 3 = 50°C。兩份熱水各降 20°C，正好讓一份冷水升 40°C。',
    },
  ],
};

export default lesson;
