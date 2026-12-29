// 3-1 功。課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
// 每次都指定是哪個力對哪個物體做功。只算固定的力和直線位移同向、垂直、反向的情形。
import type { Lesson } from '../../lib/types';

const work: Lesson = {
  id: '3-1',
  title: '功',
  steps: [
    {
      kind: 'choice',
      id: 'wall',
      prompt: '你用力推牆，推了半分鐘，手都痠了。牆一直沒動。物理上，你的推力有對牆做功嗎？',
      options: [
        {
          id: 'tired',
          label: '有，手痠表示花了力氣',
          feedback: '你確實消耗了能量。現在把目光從手移到牆上。推了這麼久，牆往前移了多遠？',
        },
        { id: 'still', label: '沒有，牆沒移動' },
        {
          id: 'no-force',
          label: '沒有，牆沒有受到推力',
          feedback: '想想 2-3 的作用力與反作用力。你感覺牆在推你的手，那你的手有沒有在推牆？',
        },
      ],
      answer: 'still',
      explanation: '手有出力，身體也會消耗能量。可是牆一直沒移動，所以你的推力對牆做的功是 0。',
      guide: [
        {
          kind: 'concept',
          id: 'watch-the-object',
          title: '看被推的東西',
          body: ['在牆上貼一張貼紙，從旁邊看它。', '要判斷推力對牆做了多少功，先看施力的地方有沒有移動。'],
        },
        {
          kind: 'number',
          id: 'sticker',
          prompt: '推牆的半分鐘裡，貼紙一直停在原來的位置。它移動了幾公尺？',
          answer: 0,
          unit: '公尺',
          explanation: '貼紙一步也沒往前，移動了 0 公尺。即使用很大的力，施力的地方沒移動，這個力做的功就是 0。',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'same-direction',
      title: '換成推得動的箱子',
      body: [
        '你一直用 5 N 的力往右推，箱子往右移了 3 公尺。每推過 1 公尺，推力就對箱子做 5 焦耳的功，總共做了 15 焦耳。',
        '力固定，物體沿直線朝力的方向移動時，功 = 力 × 移動距離。',
        '功的單位是焦耳（J）。1 N 的力沿著移動方向推了 1 公尺，就做了 1 J 的功。',
      ],
    },
    {
      kind: 'formula',
      id: 'push-box',
      prompt: '你用固定的力 6 N 往右推箱子。花了 2 秒，箱子往右移了 4 公尺。你的推力對箱子做了多少功？',
      tiles: ['2', '×', '4', '+', '6'],
      accepted: [['6', '×', '4']],
      wrongForms: [
        { tokens: ['6', '×', '2'], feedback: '你找到了推力。再看一下，2 的單位是秒。要算功，還需要知道箱子往右移了幾公尺。' },
        { tokens: ['6', '+', '4'], feedback: '力和距離都找對了。每推過 1 公尺就做 6 J 的功，一共推了 4 公尺，要把幾個 6 加起來？' },
        { tokens: ['4', '×', '2'], feedback: '你選了距離和時間。換一個人用更大的力推同樣遠，做的功也會改變。哪一塊是推力？' },
      ],
      answer: 24,
      unit: 'J',
      wrongAnswers: [
        { value: 12, feedback: '再看一次拼好的算式。箱子每往右移 1 公尺，推力就做 6 J 的功。你算了幾公尺？' },
        { value: 10, feedback: '6 加 4 會得到 10。看看你拼好的運算符號，這裡要算幾個 6？' },
      ],
      explanation: '推力和移動方向相同，推力做的功是 6 × 4 = 24 J。用同樣的力推同樣遠，花的時間不同，做的功也一樣多。',
      guide: [
        {
          kind: 'number',
          id: 'two-metres',
          prompt: '用 6 N 的力一直往右推。箱子每往右移 1 公尺，推力做 6 J 的功。只看前 2 公尺，推力做了多少功？',
          answer: 12,
          unit: 'J',
          explanation: '兩段各 6 J，合起來是 12 J。原題的箱子移了 4 公尺，等於走了兩段這麼長的路。',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'direction',
      title: '同一袋菜，分三段搬',
      diagram: 'work-direction',
      body: [
        '把菜提起來，端著往前走，再放下。手一直往上托，袋子移動的方向卻變了。',
        '力和移動方向相同，做正功。兩個方向垂直，做的功是 0。',
        '方向相反，做負功。力固定、物體沿直線反向移動時，先算力的大小 × 移動距離，再加上負號。',
      ],
    },
    {
      kind: 'number',
      id: 'lift',
      prompt: '第一段，把菜提起來。袋子筆直往上移了 1 公尺，這一段手一直用 20 N 的力往上托。手對袋子做了多少功？',
      answer: 20,
      unit: 'J',
      wrongAnswers: [
        { value: 0, feedback: '你可能想到重力也在往下拉。這一題只看手的力。袋子有沿著手施力的方向移動嗎？' },
        { value: -20, feedback: '大小算對了。重力往下，手卻往上托。這一題問的是哪一個力做的功？' },
      ],
      explanation: '手往上托，袋子也往上移，兩個方向相同。手對袋子做正功，20 × 1 = 20 J。',
    },
    {
      kind: 'choice',
      id: 'carry',
      prompt: '第二段，袋子保持同一高度，水平往前移了 3 公尺。只看手往上托的 20 N，這個力對袋子做了多少功？',
      options: [
        { id: 'zero', label: '0 J' },
        {
          id: 'positive',
          label: '60 J',
          feedback: '20 × 3 用到了向上的力和向前的距離。直接相乘之前，先看這兩個方向一樣嗎？',
        },
        {
          id: 'negative',
          label: '−60 J',
          feedback: '做負功時，力和移動的方向相反。手往上托，袋子有往下移嗎？',
        },
      ],
      answer: 'zero',
      explanation: '手往上托，袋子水平往前移，兩個方向垂直。這 3 公尺裡，袋子往上移了 0 公尺，所以向上的托力做了 0 J 的功。',
      guide: [
        {
          kind: 'number',
          id: 'height-change',
          prompt: '袋子底部一路都離地 1 公尺。走到桌邊時，袋子底部比出發時高了幾公尺？',
          answer: 0,
          unit: '公尺',
          wrongAnswers: [{ value: 3, feedback: '3 公尺是往前走的距離。要看高度變化，試著比較袋子前後離地多高。' }],
          explanation: '高度變化是 1 − 1 = 0 公尺。袋子雖然往前移，卻沒有沿著托力的方向移動。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'lower',
      prompt: '第三段，把菜放低。袋子筆直往下移了 0.5 公尺，手仍用固定的力 20 N 往上托。手對袋子做了多少功？',
      answer: -10,
      unit: 'J',
      wrongAnswers: [
        { value: 10, feedback: '20 × 0.5 的大小算對了。跟第一段比一比，手還是往上托，袋子現在往哪裡移動？' },
        { value: 0, feedback: '上一段袋子保持同一高度。現在袋子往下移，移動方向還和托力垂直嗎？' },
      ],
      explanation: '手往上托，袋子往下移。方向相反，手做負功，算出來是 −(20 × 0.5) = −10 J。負號表示這個力在阻礙袋子下移。',
      guide: [
        {
          kind: 'choice',
          id: 'lower-direction',
          prompt: '放低袋子時，手施力的方向和袋子移動的方向有什麼關係？',
          options: [
            { id: 'same', label: '相同', feedback: '手跟著袋子一起往下移，但手掌仍然向上托著袋子。想想手掌施力的方向。' },
            { id: 'opposite', label: '相反' },
            { id: 'perpendicular', label: '垂直', feedback: '往上和往前互相垂直。這一段袋子沿著上下方向移動，再比較一次。' },
          ],
          answer: 'opposite',
          explanation: '向上的托力和向下的移動方向相反。算出功的大小後，記得用符號表示這個方向關係。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'steady-box',
      prompt: '回到箱子。你往右推 6 N，地面的摩擦力往左 6 N。箱子等速往右滑了 4 公尺。推力和摩擦力各做了多少功？',
      options: [
        {
          id: 'net',
          label: '兩個力各做 0 J',
          feedback: '你想到了 2-7 的平衡。合力是 0，兩個力卻都還在。分開看，哪個力跟箱子移動的方向相同？',
        },
        { id: 'cancel', label: '推力 24 J，摩擦力 −24 J' },
        {
          id: 'both-positive',
          label: '推力和摩擦力都做了 24 J 的正功',
          feedback: '兩個力一樣大，大小都算對了。摩擦力往左，箱子往右，摩擦力做的功要用哪個符號？',
        },
      ],
      answer: 'cancel',
      explanation: '推力跟移動方向相同，做了 6 × 4 = 24 J 的功。摩擦力跟移動方向相反，做了 −24 J 的功。兩個功加起來才是 0 J。這就像 2-7 的兩個力，合起來是 0，各自都還在。',
    },
  ],
};

export default work;
