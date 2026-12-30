// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-4',
  title: '串聯與並聯',
  steps: [
    {
      kind: 'concept',
      id: 'paths',
      diagram: 'connections',
      title: '先數有幾條路',
      body: ['兩個電阻首尾相接、中間沒有分岔，叫串聯。電流相同，兩端電壓加起來等於總電壓。', '兩個電阻跨接在相同的兩個節點上，叫並聯。兩端電壓相同，分流前的總電流等於各支路電流之和。', '把一組電阻換成一個電阻，在相同電壓下總電流不變，這個電阻的阻值就叫等效電阻。串聯時電流相同，電壓相加，所以電阻也相加。'],
    },
    {
      kind: 'sim',
      id: 'circuits',
      sim: 'circuits',
      prompt: '把兩個 6 Ω 的電阻接在 6 V 理想電源上。切換接法，再切斷乙所在的那段線，看看甲還有沒有電流。',
    },
    {
      kind: 'number',
      id: 'sum',
      prompt: '兩個 6 Ω 電阻串聯，整組的等效電阻是多少？',
      answer: 12,
      unit: 'Ω',
      wrongAnswers: [
        { value: 6, feedback: '這是一個電阻的阻值。沿著電流的路徑走，還要經過幾個電阻？' },
        { value: 3, feedback: '分流時等效電阻可以變小。這裡的電流有岔路可以走嗎？' },
      ],
      explanation: '電流依序通過兩個電阻，兩端電壓相加。串聯的等效電阻是 6 + 6 = 12 Ω。',
    },
    {
      kind: 'number',
      id: 'branches',
      prompt: '兩個 6 Ω 電阻並聯接到 6 V 電源。電源總共供應多少電流？',
      answer: 2,
      unit: 'A',
      wrongAnswers: [
        { value: 1, feedback: '你算出一條支路上的電流了。另一條支路接在同一個電源上，匯合時還要加上多少？' },
        { value: 0.5, feedback: '你把兩個電阻加起來了。沿導線走一遍，電流必須依序通過它們，還是可以分成兩路？' },
      ],
      explanation: '每一支路都有 6 V，電流各是 1 A。匯合後共 2 A。',
      guide: [
        {
          kind: 'number',
          id: 'one',
          prompt: '只看甲支路，6 V 除以 6 Ω，得到多少電流？',
          answer: 1,
          unit: 'A',
          explanation: '乙支路的條件相同。回到分岔前要把兩路合起來。',
        },
        { kind: 'concept', id: 'branches-idea', title: '從兩條路回到主幹', body: ['想像兩條支路各接一個電流表。分岔前的電流表要記錄所有流過的電荷，應該把兩個讀數怎麼合併？'] },
      ],
    },
    {
      kind: 'choice',
      id: 'out',
      prompt: '家裡兩盞燈各自接在同一對電源線上。只關掉其中一盞的支路開關，另一盞會怎樣？假設電源電壓穩定。',
      options: [
        { id: 'out', label: '兩盞燈都會熄滅', feedback: '同一條路被切斷，沿路的燈確實會熄滅。另一盞燈通往電源的路徑也經過這個開關嗎？' },
        { id: 'on', label: '維持原來的亮度' },
        { id: 'bright', label: '一定變亮，電流全流到它那邊', feedback: '少了一條支路，電源供應的總電流也會變。另一盞燈兩端的電壓和電阻有改變嗎？' },
      ],
      answer: 'on',
      explanation: '並聯的另一支路仍有相同電壓，燈的亮度不變。',
      guide: [
        {
          kind: 'concept',
          id: 'trace',
          title: '想像乙的線斷了',
          body: ['甲、乙各有一條支路接到電源兩端。想像乙的支路斷了，從電源一端出發，經過甲還能回到電源另一端嗎？'],
        },
      ],
    },
    {
      kind: 'number',
      id: 'equivalent',
      prompt: '兩支路並聯，總電流 2 A，電源 6 V。若改用單一電阻，想讓總電流不變，要用幾歐姆？',
      answer: 3,
      unit: 'Ω',
      wrongAnswers: [
        { value: 12, feedback: '兩個電阻串聯時才直接相加。這裡電流分兩路，若改用一個電阻，應把電源電壓除以哪個電流？' },
      ],
      explanation: '6 ÷ 2 = 3 Ω。多一條並聯路徑讓電流更容易通過，等效電阻比原本每一個都小。',
    },
  ],
};

export default lesson;
