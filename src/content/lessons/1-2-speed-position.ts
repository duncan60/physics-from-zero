// 1-2 速度與位置。課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const speedPosition: Lesson = {
  id: '1-2',
  title: '速度與位置',
  steps: [
    {
      kind: 'concept',
      id: 'distance',
      title: '走了多遠？',
      body: [
        '每秒走 10 公尺，走 2 秒，就走了 20 公尺。',
        '速率是速度的大小。速率不變時，路程 = 速率 × 時間。',
        '速度的單位「公尺/秒」，意思就是「每秒走幾公尺」。',
      ],
    },
    {
      kind: 'number',
      id: 'ten-by-one',
      prompt: '速度是每秒 10 公尺，走了 1 秒。總共走了幾公尺？',
      answer: 10,
      unit: '公尺',
      wrongAnswers: [
        { value: 11, feedback: '你用上了速率和時間，方向沒錯。不過要用乘的，不是加的：路程 = 速率 × 時間。' },
      ],
      explanation: '路程 = 速率 × 時間 = 10 × 1 = 10 公尺。這正是上一課，球在空中 1 秒往前走的距離。',
    },
    {
      kind: 'number',
      id: 'six-by-three',
      prompt: '腳踏車每秒騎 6 公尺，騎了 3 秒。總共騎了幾公尺？',
      answer: 18,
      unit: '公尺',
      wrongAnswers: [
        { value: 9, feedback: '兩個數字都用上了。不過 6 + 3 是把速度和時間加在一起。每秒騎 6 公尺、騎了 3 秒，就是 3 個 6 公尺。' },
        { value: 2, feedback: '你想到要把速度和時間放在一起算，這沒錯。不過騎得越久，應該走得越遠，用除的反而變少了。' },
      ],
      explanation: '路程 = 速率 × 時間 = 6 × 3 = 18 公尺。每秒 6 公尺，3 秒就是 6 + 6 + 6。',
    },
    {
      kind: 'choice',
      id: 'faster-ahead',
      prompt: '兩台車在同一條直路上往同一個方向開。現在開得比較快的那台，一定在前面嗎？',
      options: [
        { id: 'not-always', label: '不一定' },
        {
          id: 'always',
          label: '一定，比較快的那台一定在前面',
          feedback: '現在開得比較快，能告訴你它之前走了多遠嗎？假設 B 車一開始在 A 車前方 100 公尺，A 車每秒 10 公尺，B 車每秒 2 公尺。1 秒後，誰在前面？',
        },
      ],
      answer: 'not-always',
      explanation: '位置要看起點，也要看往前走了多遠。像 A 車從 0 公尺處出發、每秒 10 公尺，B 車從 100 公尺處出發、每秒 2 公尺：1 秒後 A 車在 10 公尺處，B 車在 102 公尺處，比較慢的 B 車反而在前面。',
    },
    {
      kind: 'concept',
      id: 'compute-position',
      title: '位置要算出來',
      body: [
        '在直路上，先選往前為正方向。從起點到終點，位置改變了多少，就叫做「位移」。',
        '從 0 公尺處往前走 10 公尺，再退回 3 公尺，你在哪裡？',
        '你一共走了 13 公尺，這是路程。你在起點前方 7 公尺，位移是 +7 公尺。',
        '現在的位置 = 起點 + 位移。這次就是 0 + 7 = 7 公尺。',
      ],
    },
  ],
};

export default speedPosition;
