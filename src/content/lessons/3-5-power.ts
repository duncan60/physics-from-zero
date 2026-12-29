// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '3-5',
  title: '功率',
  steps: [
    {
      kind: 'choice',
      id: 'cranes',
      prompt: '兩台吊車各用 100 N 的固定拉力把貨物垂直往上拉 6 公尺。甲花 3 秒，乙花 6 秒。哪一台的拉力做的功比較多？',
      options: [
        { id: 'fast', label: '甲，因為拉得快', feedback: '甲每秒拉得比較遠。回想 3-1，算整段的功要用每秒的距離，還是全程的距離？' },
        { id: 'equal', label: '一樣多' },
        { id: 'slow', label: '乙，因為拉得久', feedback: '乙確實拉了比較久。拉力相同，最後有多拉幾公尺嗎？' },
      ],
      answer: 'equal',
      explanation: '兩台的拉力都做了 100 × 6 = 600 J 的功。甲只用一半的時間就做完，差別在做功的快慢。',
    },
    {
      kind: 'concept',
      id: 'per-second',
      title: '把功分給每一秒',
      body: [
        '平均功率 = 做的功 ÷ 花的時間。每秒做 1 J 的功，功率就是 1 瓦特（W）。',
        '甲在 3 秒內做了 600 J 的功，平均功率是 600 ÷ 3 = 200 W。這裡數字後面的 W 是瓦特，和第 2 站用 W 代表重量的寫法不同。',
      ],
    },
    {
      kind: 'formula',
      id: 'slow-crane',
      prompt: '乙吊車拉了 6 公尺，花了 6 秒，做了 600 J 的功。用功和時間拼出乙的平均功率。',
      tiles: ['6', '×', '600', '6', '÷'],
      tileLabels: ['距離', undefined, '功', '時間', undefined],
      accepted: [['600|功', '÷', '6|時間']],
      wrongForms: [
        { tokens: ['600|功', '÷', '6|距離'], feedback: '兩個 6 很像！用功除以公尺，會算出沿路的拉力。要算每秒做多少功，應選哪一塊？' },
        { tokens: ['600|功', '×', '6|時間'], feedback: '功和時間都找對了。要把總量平均分給每一秒，該用哪個符號？' },
      ],
      answer: 100,
      unit: 'W',
      wrongAnswers: [{ value: 200, feedback: '這是甲的平均功率。乙花的時間是甲的幾倍？' }],
      explanation: '要用代表時間的 6。600 J ÷ 6 秒 = 100 W，正好是甲的一半。',
      guide: [
        { kind: 'number', id: 'two-seconds', prompt: '換一台小馬達，2 秒內做了 80 J 的功。平均每秒做多少焦耳的功？', answer: 40, unit: 'J', explanation: '80 ÷ 2 = 40。先找總共做了多少功，再看要分給幾秒。' },
      ],
    },
    {
      kind: 'number',
      id: 'motor',
      prompt: '小馬達連續運轉了 5 秒，平均輸出功率是 40 W。這段時間它對外做了多少功？',
      answer: 200,
      unit: 'J',
      wrongAnswers: [
        { value: 8, feedback: '40 W 已經是平均每秒做的功有多少了。連續做了 5 秒，總量應該比一秒多還是少？' },
        { value: 40, feedback: '這是平均一秒的量。把每一秒的份量合起來看看。' },
      ],
      explanation: '平均每秒做 40 J，5 秒就是 40 × 5 = 200 J。知道平均功率和時間，相乘就能算回功。',
    },
    {
      kind: 'number',
      id: 'stairs',
      prompt: '你把重 60 N 的背包送上樓，垂直升高 4 公尺，花了 8 秒。只看背包增加的重力位能，平均每秒增加多少焦耳？請用瓦特表示。',
      answer: 30,
      unit: 'W',
      wrongAnswers: [{ value: 240, feedback: '整段增加的位能已經算出來了。現在要分給幾秒？' }],
      explanation: '位能增加 60 × 4 = 240 J，平均每秒增加 240 ÷ 8 = 30 J，換成功率就是 30 W。',
      guide: [
        { kind: 'number', id: 'gain', prompt: '先只看背包。重量 60 N，高度增加 4 公尺，重力位能增加多少？', answer: 240, unit: 'J', explanation: '重量乘上升高度，60 × 4 = 240 J。接著用時間求平均。' },
      ],
    },
    {
      kind: 'match',
      id: 'units',
      prompt: '捲揚機用 20 N 的力垂直向上拉了 6 公尺，花了 3 秒。把每個數字配到它代表的量。',
      pairs: [
        { left: '120 J', right: '拉力做的功' },
        { left: '40 W', right: '平均功率' },
        { left: '20 N', right: '拉力大小' },
        { left: '2 公尺/秒', right: '平均速率' },
      ],
      explanation: '20 × 6 = 120 J 是功，120 ÷ 3 = 40 W 是平均功率。距離除以時間，6 ÷ 3 = 2 公尺/秒，才是平均速率。',
    },
  ],
};

export default lesson;
