// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-2',
  title: '光子與光電效應',
  steps: [
    {
      kind: 'concept',
      id: 'packet',
      title: '一束光有多少能量？',
      body: ['光和物質交換能量時，可以一份一份地傳遞。這樣的一份光叫光子。每個光子的能量等於普朗克常數乘上頻率。', '常用電子伏特（eV）表示微小的能量。光的頻率加倍，每個光子的能量就加倍。固定頻率時，增加光子數會增加總能量。'],
    },
    {
      kind: 'number',
      id: 'double',
      prompt: '甲光的每個光子帶 2 eV。乙光的頻率是甲的兩倍，乙光每個光子的能量是多少？',
      answer: 4,
      unit: 'eV',
      wrongAnswers: [
        { value: 1, feedback: '你已經用上兩倍這個比例。頻率提高時，單顆光子的能量應該跟著增加，還是減少？' },
      ],
      explanation: '每個光子的能量跟頻率成正比，所以是 2 × 2 = 4 eV。',
    },
    {
      kind: 'concept',
      id: 'threshold',
      title: '電子要先離開金屬',
      body: ['用光照射金屬，電子可能逸出，叫光電效應。電子離開表面至少要付出的能量叫逸出功。', '在單光子模型中，一個電子一次吸收一個光子。光子能量達到門檻時，光子能量減去逸出功就是逸出電子的最大動能。'],
    },
    {
      kind: 'sim',
      id: 'photons',
      sim: 'photons',
      prompt: '這塊金屬的逸出功為 3 eV。先把單顆光子能量從 2 eV 提到 4 eV。再增加每秒光子數，觀察電子數和最大動能各有什麼變化。',
    },
    {
      kind: 'choice',
      id: 'bright',
      prompt: '某金屬逸出功為 3 eV。單光子照射下，每顆光子只有 2 eV。頻率不變，光子數增加十倍，會怎樣？',
      options: [
        { id: 'more', label: '逸出電子增加十倍', feedback: '光子數確實增加了。先看其中一顆，它的能量達到讓電子離開金屬的門檻了嗎？' },
        { id: 'none', label: '仍沒有電子逸出' },
        { id: 'fast', label: '每顆電子都能得到 20 eV', feedback: '十顆光子的總能量確實是 20 eV。在這裡的單光子模型中，一個電子一次吸收幾顆光子？' },
      ],
      answer: 'none',
      explanation: '每顆光子仍只有 2 eV，未達門檻。增加光子數只增加未達門檻的光子。',
      guide: [
        {
          kind: 'concept',
          id: 'single',
          title: '只看一次吸收',
          body: ['把其他光子遮住，想想單一光子能交給一個電子多少能量，再跟逸出功比較。'],
        },
      ],
    },
    {
      kind: 'formula',
      id: 'kinetic',
      prompt: '換用每顆 5 eV 的光子照射逸出功為 3 eV 的金屬。逸出電子最大動能是多少？',
      tiles: ['3', '÷', '5', '+', '−'],
      accepted: [['5', '−', '3']],
      wrongForms: [
        { tokens: ['5', '+', '3'], feedback: '兩個數值都找到了。逸出功是電子離開表面要耗用的能量，會讓剩下的動能增加還是減少？' },
      ],
      answer: 2,
      unit: 'eV',
      wrongAnswers: [
        { value: 5, feedback: '這是入射光子的全部能量。電子離開金屬要花掉一部分，還能把全部都當成動能嗎？' },
      ],
      explanation: '5 eV 中至少要用 3 eV 離開表面，最多剩下 2 eV 動能。',
      guide: [
        {
          kind: 'number',
          id: 'spend',
          prompt: '電子要離開逸出功為 3 eV 的金屬表面，最少用掉多少能量？',
          answer: 3,
          unit: 'eV',
          explanation: '這部分不能再算成電子的動能。',
        },
        { kind: 'concept', id: 'kinetic-idea', title: '能量用在哪裡？', body: ['畫一條長度代表光子能量的橫條，先塗掉離開金屬必須用掉的部分。沒有其他能量損失時，剩下的長度代表什麼？'] },
      ],
    },
  ],
};

export default lesson;
