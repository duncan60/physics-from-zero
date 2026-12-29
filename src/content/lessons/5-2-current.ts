// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-2',
  title: '讓電流繞一圈',
  steps: [
    {
      kind: 'choice',
      id: 'gap',
      prompt: '手電筒裝了新電池，但開關斷開，燈泡完好。穩定後，燈泡裡的電流如何？',
      options: [
        { id: 'none', label: '沒有電流' },
        { id: 'half', label: '電流從一端流進就停在燈泡', feedback: '如果電荷一直進、沒有出去，燈泡裡的電荷會怎麼變？' },
        { id: 'full', label: '有電池就一定有電流', feedback: '用手指沿著導線走，能從電池一端回到另一端嗎？' },
      ],
      answer: 'none',
      explanation: '開關斷開讓回路中斷，無法維持電流。',
      guide: [
        {
          kind: 'concept',
          id: 'loop',
          title: '走完一圈',
          body: ['沿著電池、導線、燈泡、開關走一遍。哪一段有空隙？'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'flow',
      title: '每秒通過多少電荷',
      body: ['電荷量的單位是庫侖（C）。電流表示每秒通過某截面的淨電荷量，1 安培（A）就是每秒 1 庫侖。', '在金屬導線裡自由移動的是電子。約定的電流方向跟正電荷移動方向相同，和電子漂移方向相反。'],
    },
    {
      kind: 'number',
      id: 'rate',
      prompt: '電流穩定時，導線某截面在 3 秒內通過 12 C 的電荷。電流大小是多少？',
      answer: 4,
      unit: 'A',
      wrongAnswers: [
        { value: 36, feedback: '要找每秒的份量，該分成幾份？' },
        { value: 12, feedback: '這是三秒合計的電荷量。' },
      ],
      explanation: '12 C 平均分到 3 秒，每秒通過 4 C。',
      guide: [
        {
          kind: 'number',
          id: 'one',
          prompt: '如果 3 秒通過 3 C，平均一秒通過多少？',
          answer: 1,
          unit: 'C',
          explanation: '用總電荷量除以秒數，再套用到原題。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'direction',
      prompt: '電池外的金屬導線中，電子整體向左漂移。約定的電流方向呢？',
      options: [
        { id: 'left', label: '跟著電子向左走', feedback: '電子的電性和約定用的正電荷相反。' },
        { id: 'right', label: '向右' },
        { id: 'zero', label: '正負電荷會抵消，沒有電流', feedback: '導線整體中性時，電子仍可以定向移動。' },
      ],
      answer: 'right',
      explanation: '負電荷向左移動，等效的正電荷移動方向向右。',
    },
    {
      kind: 'concept',
      id: 'voltage',
      title: '電池提供能量',
      body: ['電壓描述每單位電荷的電位能差。相差 1 伏特（V），代表每庫侖相差 1 焦耳。', '穩定的單一路徑裡，燈泡把電能轉成光和熱。每秒進出燈泡的電荷量相同。'],
    },
    {
      kind: 'number',
      id: 'bulb',
      prompt: '電流穩定，燈泡入口每秒通過 2 C。出口在 5 秒內共通過多少電荷？',
      answer: 10,
      unit: 'C',
      wrongAnswers: [
        { value: 2, feedback: '這是一秒的份量。題目要累計幾秒？' },
        { value: 0, feedback: '發光時電能改變形式，電荷仍會離開燈泡。' },
      ],
      explanation: '出口每秒也有 2 C 通過，五秒共 2 × 5 = 10 C。',
    },
  ],
};

export default lesson;
