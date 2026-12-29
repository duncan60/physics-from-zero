// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '3-3',
  title: '重力位能',
  steps: [
    {
      kind: 'choice',
      id: 'shelf',
      prompt: '同一本書，先後從高架和矮凳上由靜止放手。兩次都落到地板，不計空氣阻力。哪一次重力對書做的功比較多？',
      options: [
        { id: 'high', label: '從高架落下' },
        { id: 'same', label: '一樣多，因為是同一本書', feedback: '書的重量的確相同。回想 3-1，除了力的大小，還要看書往下移了多遠。' },
        { id: 'low', label: '從矮凳落下', feedback: '從矮凳落下比較快到地板。重力每往下拉一公尺做的功相同，哪一次能多拉一段？' },
      ],
      answer: 'high',
      explanation: '重力向下，書也向下移。從高架落下的距離更長，重力做的正功更多，書落地前的動能也更大。',
    },
    {
      kind: 'concept',
      id: 'level',
      title: '先選哪裡算零',
      body: [
        '書放得越高，書和地球之間儲存的重力位能就越多。先把地板當作零點，往上量高度。',
        '在地面附近，重力位能 = 重量 × 高度 = 質量 × g × 高度，單位是 J。地球的 g 約 9.8，這裡取 10 公尺/秒²。',
      ],
    },
    {
      kind: 'formula',
      id: 'pack',
      prompt: '把地板當作零點。3 公斤的背包放在離地 2 公尺的架子上，g 取 10 公尺/秒²。背包的重力位能是多少？',
      tiles: ['2', '×', '10', '+', '3', '÷', '×'],
      accepted: [['3', '×', '10', '×', '2']],
      wrongForms: [
        { tokens: ['3', '×', '10'], feedback: '這是背包的重量，單位是 N。要從 N 算到 J，還要用到架子的哪個數字？' },
        { tokens: ['3', '×', '2'], feedback: '你找到了質量和高度。先把公斤換成重量，還需要哪一塊？' },
      ],
      answer: 60,
      unit: 'J',
      wrongAnswers: [{ value: 30, feedback: '你算到背包的重量了。架子離地幾公尺？' }],
      explanation: '重量是 3 × 10 = 30 N，位能是 30 × 2 = 60 J。',
      guide: [
        { kind: 'number', id: 'pack-weight', prompt: '先用 2-4 的算法。3 公斤的背包，g 取 10 公尺/秒²，重量是多少？', answer: 30, unit: 'N', explanation: '每公斤重 10 N，3 公斤重 30 N。再看看背包比零點高多少。' },
      ],
    },
    {
      kind: 'number',
      id: 'new-zero',
      prompt: '背包沒動，重量仍是 30 N，離地 2 公尺。改把離地 1 公尺的桌面當成零點。現在背包的重力位能是多少？',
      answer: 30,
      unit: 'J',
      wrongAnswers: [
        { value: 60, feedback: '這是拿地板當零點算出的值。從桌面量起，背包還高出多少？' },
        { value: 0, feedback: '放在桌面上的物品位能是零。背包和桌面一樣高嗎？' },
      ],
      explanation: '背包比桌面高 2 − 1 = 1 公尺，位能是 30 × 1 = 30 J。換零點只改變讀數，背包沒有真的掉下來。',
    },
    {
      kind: 'concept',
      id: 'change',
      title: '同一段落差，換零點也一樣',
      body: [
        '背包從架子落到桌面，以地板為零，位能從 60 J 變成 30 J。以桌面為零，則從 30 J 變成 0 J。',
        '兩次都少了 30 J。重力做多少正功，重力位能就減少多少。往上提時則相反。',
      ],
    },
    {
      kind: 'choice',
      id: 'ramp',
      prompt: '把同一箱貨從地板送到同一個平台。走長斜坡，或直接往上吊，哪一種讓重力位能增加得更多？',
      options: [
        { id: 'ramp', label: '走斜坡，因為路比較長', feedback: '沿斜坡走得遠，這點沒錯。若拿尺垂直量平台離地多高，兩條路量出來會不同嗎？' },
        { id: 'equal', label: '一樣多' },
        { id: 'hoist', label: '直接吊，因為全程往上', feedback: '吊起來的確一路向上。走斜坡最後到了哪個高度？' },
      ],
      answer: 'equal',
      explanation: '同一箱貨的重量一樣，起點和終點的高度也一樣。就算途中有摩擦，位能的變化仍只看垂直落差和重量。',
    },
    {
      kind: 'number',
      id: 'lift-gravity',
      prompt: '貨箱重 50 N，從地面垂直吊到 3 公尺高的平台。這一段，重力對貨箱做了多少功？',
      answer: -150,
      unit: 'J',
      wrongAnswers: [{ value: 150, feedback: '這是增加的重力位能。題目問重力做的功，重力和貨箱移動的方向相同嗎？' }],
      explanation: '上升時重力向下，重力做了 −50 × 3 = −150 J 的功，位能增加了 150 J。',
      guide: [
        { kind: 'choice', id: 'up-sign', prompt: '箱子往上移，地球往下拉。重力做哪一種功？', options: [
          { id: 'minus', label: '負功' },
          { id: 'plus', label: '正功', feedback: '想想 3-1 放低袋子時，方向相反的力做哪一種功？' },
        ], answer: 'minus', explanation: '力和移動方向相反，算完大小記得加負號。' },
      ],
    },
  ],
};

export default lesson;
