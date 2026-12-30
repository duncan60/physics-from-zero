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
        { id: 'half', label: '電流從一端流進就停在燈泡', feedback: '你有注意到電荷流進燈泡。若只進不出，燈泡裡的電荷會一直累積，還能保持穩定嗎？' },
        { id: 'full', label: '有電池就一定有電流', feedback: '電池能提供電壓。沿導線繞一圈，遇上斷開的開關，電荷還有完整的路能走嗎？' },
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
        { value: 36, feedback: '電荷量和時間都用到了。12 C 分布在 3 秒裡，平均每秒通過的量會比總量多還是少？' },
        { value: 12, feedback: '12 C 是整段時間的總量。要知道每秒的份量，該把它平均分成幾份？' },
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
        { kind: 'concept', id: 'rate-idea', title: '用單位檢查', body: ['電流的單位安培表示每秒通過幾庫侖。把原題的數字換回去，讓庫侖在分子、秒在分母。'] },
      ],
    },
    {
      kind: 'choice',
      id: 'direction',
      prompt: '電池外的金屬導線中，電子整體向左漂移。約定的電流方向呢？',
      options: [
        { id: 'left', label: '跟著電子向左走', feedback: '電子確實往左移。電流方向是用正電荷的移動方向來約定的，電子帶的電和它同號嗎？' },
        { id: 'right', label: '向右' },
        { id: 'zero', label: '正負電荷會抵消，沒有電流', feedback: '導線整體可以維持電中性。想像在導線上畫一道線，仍有電子朝同一方向通過這道線嗎？' },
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
        { value: 2, feedback: '2 C 是每一秒的份量。電流穩定，進出一樣多，出口要累計幾個這樣的份量？' },
        { value: 0, feedback: '燈泡發光時，電能轉成光和熱。若電荷只進不出，燈泡還能維持穩定嗎？' },
      ],
      explanation: '出口每秒也有 2 C 通過，五秒共 2 × 5 = 10 C。',
    },
  ],
};

export default lesson;
