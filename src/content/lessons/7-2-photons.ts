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
        { value: 1, feedback: '頻率提高時，每個光子會帶更多還是更少能量？' },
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
        { id: 'more', label: '逸出電子增加十倍', feedback: '先檢查單顆光子付得起逸出功嗎？' },
        { id: 'none', label: '仍沒有電子逸出' },
        { id: 'fast', label: '每顆電子都能得到 20 eV', feedback: '這個模型裡，一個電子一次吸收幾顆光子？' },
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
        { tokens: ['5', '+', '3'], feedback: '逸出功是離開表面的能量成本。它會增加電子的動能嗎？' },
      ],
      answer: 2,
      unit: 'eV',
      wrongAnswers: [
        { value: 5, feedback: '先扣掉電子離開金屬所需的能量。' },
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
      ],
    },
  ],
};

export default lesson;
