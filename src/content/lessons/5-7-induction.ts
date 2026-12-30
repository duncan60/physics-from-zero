// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-7',
  title: '電磁感應與發電',
  steps: [
    {
      kind: 'choice',
      id: 'still',
      prompt: '一塊強磁鐵固定在線圈內，線圈接上電流計，附近磁場也不變。等指針穩定後，會一直有感應電流嗎？',
      options: [
        { id: 'no', label: '不會' },
        { id: 'yes', label: '會，強磁鐵可以一直供電', feedback: '強磁鐵能讓更多磁力線穿過線圈。比較前後兩個時刻，穿過線圈的磁力線數量有改變嗎？' },
        { id: 'slow', label: '會，電流會一直慢慢增加', feedback: '指針持續偏轉需要持續的電流。磁鐵和線圈都固定時，還有什麼在改變？' },
      ],
      answer: 'no',
      explanation: '穿過線圈的磁場沒有改變，所以不會產生感應電流。',
      guide: [
        {
          kind: 'concept',
          id: 'photos',
          title: '比較前後兩張照片',
          body: ['把線圈想成一個框，數數穿過這個框的磁力線。磁鐵和框都固定時，前後兩次會有差別嗎？'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'flux',
      title: '穿過線圈的磁場變了',
      body: ['磁通量表示穿過一個面的磁場有多少，跟磁場強弱、面積和方向有關。', '穿過線圈的磁通量改變時，會產生推動電荷的作用，叫感應電動勢，以伏特為單位。回路閉合時就能有感應電流。'],
    },
    {
      kind: 'choice',
      id: 'pull',
      prompt: '把磁鐵 N 極推近閉合線圈時，電流計向右偏。從同一側把它沿原路拉遠，指針怎麼偏？',
      options: [
        { id: 'right', label: '也向右，因為仍然是 N 極', feedback: '靠近線圈的仍是 N 極。推近時穿過線圈的磁通量增加，拉遠時也會增加嗎？' },
        { id: 'left', label: '向左偏' },
        { id: 'zero', label: '只有推近才會產生電流', feedback: '推近確實會讓指針偏轉。拉遠時穿過線圈的磁通量也在變，這次變化的方向相同嗎？' },
      ],
      answer: 'left',
      explanation: '磁通量的變化方向顛倒，感應電流的方向也顛倒。',
    },
    {
      kind: 'concept',
      id: 'speed',
      diagram: 'motor',
      title: '發電機與馬達',
      body: ['同一個線圈、同樣的磁通量變化量，花的時間越短，平均感應電動勢的大小就越大。', '發電機讓線圈在磁場中轉動，使磁通量不斷改變。輸出的電能來自轉軸輸入的機械能。', '馬達讓線圈通電。磁場對線圈兩側的力方向相反，能讓線圈轉動，帶動扇葉。'],
    },
    {
      kind: 'number',
      id: 'ratio',
      prompt: '同一磁鐵沿相同路徑插進同一線圈。原本花 6 秒，現在只花 2 秒。平均感應電動勢的大小是原來的幾倍？',
      answer: 3,
      unit: '倍',
      wrongAnswers: [
        { value: 4, feedback: '兩次確實相差 4 秒。題目問的是倍數，同樣的變化量從 6 秒縮短成 2 秒，原本的時間是現在的幾倍？' },
      ],
      explanation: '變化量相同，時間剩三分之一，平均變化率變成三倍。',
      guide: [
        {
          kind: 'number',
          id: 'compare',
          prompt: '先換一組數字。線圈的磁通量在 8 秒內改變 16 個單位，平均每秒改變幾個單位？',
          answer: 2,
          unit: '單位',
          explanation: '用總變化量除以時間，就得到每秒的平均變化量。',
        },
        { kind: 'concept', id: 'ratio-idea', title: '比較同一段變化', body: ['如果同樣的 16 個單位只花 4 秒，每秒的變化會怎樣？回到原題，用同樣的方式比較 6 秒和 2 秒兩種情況。'] },
      ],
    },
    {
      kind: 'match',
      id: 'devices',
      prompt: '把裝置和主要的能量轉換配在一起。',
      pairs: [
        { left: '風力發電機的發電部分', right: '機械能轉成電能' },
        { left: '電風扇的馬達', right: '電能轉成機械能' },
        { left: '電熱水壺的發熱絲', right: '電能轉成內能' },
      ],
      explanation: '發電機靠電磁感應，馬達利用磁場對通電導線的力轉動。發熱絲則讓電流通過電阻來加熱。',
    },
  ],
};

export default lesson;
