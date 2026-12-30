// 3-2 動能。課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
// 本課只討論不轉動的箱子，速率皆相對地面。比較停止距離時用同一個箱子、相同且固定的摩擦力。
import type { Lesson } from '../../lib/types';

const kineticEnergy: Lesson = {
  id: '3-2',
  title: '動能',
  steps: [
    {
      kind: 'concept',
      id: 'sliding-box',
      title: '放手後，箱子還在滑',
      body: [
        '你把箱子推向一排空紙杯。手早就放開了，滑過去的箱子還是能把紙杯撞倒。',
        '物體因為運動而具有的能量叫動能，單位和功一樣，都是焦耳（J）。',
        '這一課的箱子只滑動、不轉動。我們站在地面上看，速度的大小叫速率。',
      ],
    },
    {
      kind: 'choice',
      id: 'glide',
      prompt: '箱子在水平冰面上往右滑，放手後合力是 0，速率一直是 3 公尺/秒。這時箱子的動能怎麼變？',
      options: [
        {
          id: 'zero',
          label: '放手就變成 0',
          feedback: '你看到了合力是 0。回想 2-7，合力是 0 時，原本在滑的箱子會立刻停下來嗎？',
        },
        { id: 'steady', label: '保持不變' },
        {
          id: 'fades',
          label: '慢慢減少，直到用完',
          feedback: '平常滑出去的箱子會因為摩擦而慢下來。再看題目裡的速率，有越來越小嗎？',
        },
      ],
      answer: 'steady',
      explanation: '箱子還在滑，仍有動能。箱子的質量和速率都沒變，動能就保持不變。',
    },
    {
      kind: 'concept',
      id: 'square-speed',
      title: '速率要乘上自己',
      body: [
        '動能 = 質量 × 速率 × 速率 ÷ 2。',
        '質量用公斤，速率用公尺/秒，算出的動能就是焦耳（J）。',
        '例如 4 公斤的箱子以 2 公尺/秒滑行，動能是 4 × 2 × 2 ÷ 2 = 8 J。速率乘上自己，叫做速率的平方。',
      ],
    },
    {
      kind: 'number',
      id: 'calculate',
      prompt: '換回冰面上那個箱子。它的質量是 4 公斤，速率是 3 公尺/秒。它有多少動能？',
      unit: 'J',
      answer: 18,
      wrongAnswers: [
        { value: 6, feedback: '4 × 3 ÷ 2 只用了速率一次。公式裡的速率要出現幾次？' },
        { value: 36, feedback: '你已經算出質量乘上速率的平方了。公式最後還有哪一步？' },
        { value: 12, feedback: '4 × 3 算到了質量乘速率。再看公式，速率的平方要怎麼算？算完還要除以多少？' },
        { value: 0, feedback: '合力是 0，但箱子還在動。算動能時，要代入的是合力還是速率？' },
      ],
      explanation: '先算速率的平方，3 × 3 = 9。再乘上質量、除以 2，得到 4 × 9 ÷ 2 = 18 J。',
      guide: [
        {
          kind: 'number',
          id: 'square-three',
          prompt: '速率是 3 公尺/秒。先算速率的平方，3 乘上自己是多少？',
          answer: 9,
          wrongAnswers: [{ value: 6, feedback: '3 + 3 是把 3 加兩次。平方要把兩個 3 相乘。' }],
          explanation: '3 × 3 = 9。把這個結果乘上箱子的質量 4，最後再除以 2。',
        },
      ],
    },
    {
      kind: 'table',
      id: 'double-one',
      prompt: '每次只改一件事。跟第一行比，第二行把質量加倍，第三行把速率加倍。填出兩個箱子的動能。',
      columns: ['質量（公斤）', '速率（公尺/秒）', '動能（J）'],
      rows: [
        { label: '原來', cells: ['4', '2', '8'] },
        { label: '加重', cells: ['8', '2', { answer: 16 }] },
        { label: '加快', cells: ['4', '4', { answer: 32 }] },
      ],
      retryHint: '用同一行的數字算。先把速率乘上自己，再乘上質量，最後再除以 2。',
      explanation: '加重後，8 × 2 × 2 ÷ 2 = 16 J，是原來的 2 倍。加快後，4 × 4 × 4 ÷ 2 = 32 J，是原來的 4 倍。速率加倍，公式裡的兩個速率都跟著加倍。',
      guide: [
        {
          kind: 'number',
          id: 'double-speed',
          prompt: '同一個箱子，速率從 2 變成 4 公尺/秒。只比較速率的平方，4 × 4 是 2 × 2 的幾倍？',
          unit: '倍',
          answer: 4,
          wrongAnswers: [{ value: 2, feedback: '4 ÷ 2 比的是速率。先分別算出 4 × 4 和 2 × 2，再拿大的除以小的。' }],
          explanation: '16 ÷ 4 = 4。質量沒變時，動能也跟著變成 4 倍。回到表格，哪一行是只把速率加倍？',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'work-and-energy',
      title: '功和動能怎麼連起來？',
      body: [
        '把作用在箱子上的每個力做的功加起來，就得到總功。',
        '總功 = 最後的動能 − 一開始的動能。',
        '3-1 最後一題，推力做了 24 J 的功，摩擦力做了 −24 J 的功。加起來是 0 J，所以箱子的動能沒變，和它等速滑動的結果一致。',
      ],
    },
    {
      kind: 'choice',
      id: 'stop',
      prompt: '箱子滑上水平的粗糙地面。一開始有 8 J 的動能，最後停了。只有摩擦力做功，它對箱子做了多少功？',
      options: [
        { id: 'negative', label: '−8 J' },
        {
          id: 'zero',
          label: '0 J',
          feedback: '0 J 是箱子停下來時的動能。要算這段路上做的功，還需要看哪個時刻的動能？',
        },
        {
          id: 'positive',
          label: '正的 8 J',
          feedback: '動能確實少了 8 J。回想 3-1，摩擦力和滑動方向相反，它做的功要帶什麼符號？',
        },
      ],
      answer: 'negative',
      explanation: '停下來時動能是 0 J。最後減一開始，總功是 0 − 8 = −8 J。這裡只有摩擦力做功，所以這就是摩擦力做的功。',
    },
    {
      kind: 'number',
      id: 'stopping-distance',
      prompt: '4 公斤的箱子以 2 公尺/秒滑上水平的粗糙地面，滑了 4 公尺才停。同一個箱子改成以 4 公尺/秒滑上去，這次會滑幾公尺才停？兩次都只有摩擦力做功，摩擦力大小固定且相同。',
      unit: '公尺',
      answer: 16,
      wrongAnswers: [
        { value: 8, feedback: '你把距離也加倍了。每滑 1 公尺，摩擦力讓動能減少的量相同。先想想速率加倍時，一開始的動能變成幾倍？' },
        { value: 4, feedback: '兩次的摩擦力一樣大，所以每公尺減少的動能一樣多。可是兩次出發時的動能也一樣嗎？' },
        { value: 32, feedback: '表格中的 32 J 是動能。現在要找的是距離，試著把原來的 4 公尺乘上動能的倍數。' },
      ],
      explanation: '速率變成 2 倍，動能變成 2 × 2 = 4 倍。摩擦力大小固定且相同，每滑 1 公尺減少的動能都一樣。要把 4 倍的動能減到 0，就得滑 4 倍遠，也就是 4 × 4 = 16 公尺。',
      guide: [
        {
          kind: 'number',
          id: 'loss-per-metre',
          prompt: '第一次，箱子的動能從 8 J 減到 0 J，總共滑了 4 公尺。每公尺都減少一樣多，平均每公尺減少幾焦耳？請填減少的量。',
          answer: 2,
          unit: 'J',
          wrongAnswers: [{ value: -2, feedback: '你算出的是每公尺摩擦力做的功。題目問少了多少，填減少的量就好。' }],
          explanation: '8 ÷ 4 = 2，每公尺減少 2 J。第二次一開始有 32 J，每公尺仍然減少 2 J。想想要幾公尺才減得完？',
        },
      ],
    },
  ],
};

export default kineticEnergy;
