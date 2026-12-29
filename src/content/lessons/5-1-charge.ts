// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-1',
  title: '電荷與靜電',
  steps: [
    {
      kind: 'choice',
      id: 'balloon',
      prompt: '把氣球在毛衣上摩擦，氣球得到一些電子。原本中性的氣球現在帶什麼電？',
      options: [
        { id: 'positive', label: '正電，因為多了粒子', feedback: '粒子數增加了。再想想，每顆電子帶的是哪一種電？' },
        { id: 'negative', label: '負電' },
        { id: 'zero', label: '仍然完全不帶電', feedback: '原本正負恰好抵消，現在多了一種電荷，還能抵消嗎？' },
      ],
      answer: 'negative',
      explanation: '電子帶負電。多出電子，負電荷就比正電荷多。',
      guide: [
        {
          kind: 'concept',
          id: 'balance',
          title: '把電荷想成帳本',
          body: ['質子帶正電，電子帶等量負電。原本一正一負抵消，再添一筆負電會怎樣？'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'transfer',
      title: '摩擦前後算總帳',
      body: ['摩擦能使電子從一個物體轉移到另一個。若沒有電荷進出，兩者的總電荷保持不變，叫電荷守恆。', '同號電荷互斥，異號電荷互吸。即使隔著空氣，也能互相施力。'],
    },
    {
      kind: 'number',
      id: 'loss',
      prompt: '用一顆質子的電量作為 +1 單位。原本中性的毛衣失去 6 顆電子，淨電量是多少？',
      answer: 6,
      unit: '單位',
      wrongAnswers: [
        { value: -6, feedback: '這是轉走的電子所帶的電量。留下來的是哪種電荷比較多？' },
      ],
      explanation: '每失去一顆電子，淨電量增加一單位。毛衣和氣球合計仍為零。',
      guide: [
        {
          kind: 'number',
          id: 'net',
          prompt: '先看 6 份正電和 6 份負電，互相抵消後淨電量是多少？',
          answer: 0,
          unit: '單位',
          explanation: '這是摩擦前的情形。接著移走負電。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'repel',
      prompt: '兩個原本中性的氣球都從毛衣得到電子。把它們靠近，主要的靜電作用如何？',
      options: [
        { id: 'apart', label: '互相排斥' },
        { id: 'near', label: '互相吸引，因為都帶電', feedback: '先比較兩個氣球的電性。帶電的物體也可能互斥。' },
        { id: 'none', label: '電量相同就沒有作用力', feedback: '兩邊受力大小相同，但力作用在不同氣球上。' },
      ],
      answer: 'apart',
      explanation: '兩個氣球都帶負電，同號互斥。',
    },
    {
      kind: 'concept',
      id: 'polar',
      title: '沒帶電的紙屑也會被吸起',
      body: ['帶負電的氣球靠近中性紙屑，紙屑內的正負電荷會稍微錯開。靠近氣球的一側偏正，遠側偏負。', '近側的吸引力較大，紙屑就被吸過去。這種電荷分布的改變叫極化。'],
    },
    {
      kind: 'choice',
      id: 'paper',
      prompt: '一小片紙被帶負電的氣球吸引。只看這個現象，能確定紙片帶正電嗎？',
      options: [
        { id: 'yes', label: '能，只有正電才會被吸引', feedback: '紙片若總電量為零，內部的電荷分布能不能改變？' },
        { id: 'no', label: '能確定紙片完全不帶電', feedback: '異號電荷之間也會相吸。' },
        { id: 'unknown', label: '不能，紙片也可能中性' },
      ],
      answer: 'unknown',
      explanation: '吸引可能來自異號電荷，也可能來自極化。只看到相吸還無法分辨。',
    },
  ],
};

export default lesson;
