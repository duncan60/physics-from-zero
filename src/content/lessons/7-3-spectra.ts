// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-3',
  title: '能階與光譜',
  steps: [
    {
      kind: 'concept',
      id: 'levels',
      title: '原子的能量像樓梯',
      body: ['原子只能處在某些特定能量的狀態，稱為能階。最低的是基態，比基態高的叫激發態。', '原子從高能階跳到低能階時，可以放出一個光子。光子的能量剛好等於兩個能階之差。以下把基態能量記為 0 eV。'],
    },
    {
      kind: 'number',
      id: 'drop',
      prompt: '某原子從 7 eV 的能階跳到 2 eV 的能階，放出一顆光子。光子能量是多少？',
      answer: 5,
      unit: 'eV',
      wrongAnswers: [
        { value: 7, feedback: '7 eV 是起點的能量。原子最後還留在 2 eV 那一階，光子能把原本的能量全帶走嗎？' },
        { value: 9, feedback: '你把起點和終點相加了。原子放出光子後能量降低，要找少掉多少該用哪個運算？' },
      ],
      explanation: '原子還保留 2 eV，放出的是差額 7 − 2 = 5 eV。',
      guide: [
        {
          kind: 'number',
          id: 'rest',
          prompt: '若起點是 7 eV，終點是 0 eV，會放出多少能量？',
          answer: 7,
          unit: 'eV',
          explanation: '若終點高了 2 eV，光子帶走的能量就會少一些。',
        },
        { kind: 'concept', id: 'drop-idea', title: '畫出能階差', body: ['在直尺上標記起點和終點。光子拿走的能量對應兩個刻度間的距離，該從哪一個刻度開始量？'] },
      ],
    },
    {
      kind: 'concept',
      id: 'absorb',
      title: '也能往上跳',
      body: ['在理想化的模型裡，原子吸收一顆光子跳到另一個束縛能階，光子的能量要剛好對上能階差。', '不同元素有不同的能階組合。把稀薄發光氣體的光分開，會看到特定顏色的亮線。天文學家能用譜線辨認恆星中的元素。'],
    },
    {
      kind: 'choice',
      id: 'up',
      prompt: '簡化模型只有 0、2、7 eV 三個能階。原子在基態，只吸收一顆光子跳到 7 eV，應選哪一顆？',
      options: [
        { id: 'five', label: '5 eV，等於上面兩階的差', feedback: '5 eV 確實是上面兩階的能量差。題目說原子從基態出發，起點是哪一階？' },
        { id: 'seven', label: '7 eV' },
        { id: 'nine', label: '9 eV，多一點也能湊合', feedback: '9 eV 足以跨過這個能量差，但模型只允許三個能階。完整吸收一顆後，有能階能容納多出的能量嗎？' },
      ],
      answer: 'seven',
      explanation: '從基態出發，需要 7 − 0 = 7 eV。',
    },
    {
      kind: 'table',
      id: 'lines',
      prompt: '比較直接回到基態和分兩次回去的情形。填出各次放出的光子能量。',
      columns: ['甲', '乙', '丙'],
      rows: [
        { label: '起點（eV）', cells: ['7', '7', '2'] },
        { label: '終點（eV）', cells: ['0', '2', '0'] },
        { label: '光子（eV）', cells: ['7', { answer: 5 }, { answer: 2 }] },
      ],
      retryHint: '逐欄找出原子減少的能量。',
      explanation: '直接跳回去放出一顆 7 eV 光子。分兩次則放出 5 eV 和 2 eV 各一顆，總能量相同。',
    },
    {
      kind: 'choice',
      id: 'higher',
      prompt: '從同一個 7 eV 能階出發，甲跳到基態，乙跳到 2 eV。哪一顆光子的頻率比較高？',
      options: [
        { id: 'a', label: '甲放出的光子' },
        { id: 'b', label: '乙，因為終點能量比較高', feedback: '乙的終點確實較高。原子自己留下的能量越多，能分給光子的能量會越多還是越少？' },
        { id: 'same', label: '起點一樣，所以相同', feedback: '兩者起點相同。畫出兩支向下的箭頭，終點不同時，箭頭跨過的能量差也相同嗎？' },
      ],
      answer: 'a',
      explanation: '甲的光子帶 7 eV，乙的帶 5 eV。光子能量越大，頻率越高。',
      guide: [
        {
          kind: 'concept',
          id: 'compare',
          title: '先比落差',
          body: ['想像兩個人從同一樓出發，一人下到地面，一人只下一層。哪一個人下降得多？'],
        },
      ],
    },
  ],
};

export default lesson;
