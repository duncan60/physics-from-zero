// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-6',
  title: '質能與核反應',
  steps: [
    {
      kind: 'concept',
      id: 'rest',
      title: '靜止也有能量',
      body: ['質量和能量有關。物體的靜止能量 E = m × c²，m 是質量，c 是真空光速。平方就是把一個數乘上自己，所以 c² = c × c。', '核反應前後若粒子的靜止質量總和減少，差額可以轉成動能與輻射能。把這些能量都算進去，總能量守恆。'],
    },
    {
      kind: 'number',
      id: 'square',
      prompt: '光速約是每秒 3 億公尺。先只練習平方的數字部分，3 的平方是多少？',
      answer: 9,
      wrongAnswers: [
        { value: 6, feedback: '這是把 3 加兩次。平方是把 3 和自己相乘。' },
      ],
      explanation: '3² = 3 × 3 = 9。完整計算時，單位和後面的數量級也要一起平方。',
    },
    {
      kind: 'concept',
      id: 'scale',
      title: '一點質量對應多少能量？',
      body: ['把光速和單位換算代入公式，1 毫克的質量約對應 900 億焦耳。', '計算反應釋放的能量時，看反應前後靜止質量總和的差。大部分質量仍留在產物裡。'],
    },
    {
      kind: 'formula',
      id: 'defect',
      prompt: '某反應前的粒子靜止質量合計 1000 毫克，反應後合計 999.9 毫克。每毫克對應約 900 億焦耳，差額對應多少億焦耳？',
      tiles: ['999.9', '(', '×', '900', '+', '1000', '÷', ')', '−'],
      accepted: [['(', '1000', '−', '999.9', ')', '×', '900']],
      wrongForms: [
        { tokens: ['1000', '×', '900'], feedback: '這樣是把反應前所有質量都換成能量。反應後留下了多少？' },
        { tokens: ['1000', '−', '999.9', '×', '900'], feedback: '乘法會先算。要讓質量相減這一步先算，可以用哪一對符號？' },
      ],
      answer: 90,
      unit: '億焦耳',
      wrongAnswers: [
        { value: 900, feedback: '先用反應前的總質量減掉反應後的總質量，差額有一整毫克嗎？' },
      ],
      explanation: '差額 0.1 毫克，對應約 0.1 × 900 = 90 億焦耳。',
      guide: [
        {
          kind: 'number',
          id: 'minus',
          prompt: '1000 毫克減去 999.9 毫克，差多少毫克？',
          answer: 0.1,
          unit: '毫克',
          explanation: '把差值乘以每毫克對應的能量。',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'stars',
      title: '太陽為什麼發光？',
      body: ['在太陽核心，氫原子核經過一連串反應結合成氦原子核，叫核融合。某些重原子核分成較輕的核，叫核分裂。', '這兩類反應都有能放出能量的例子。要判斷釋放多少能量，仍得比較反應物與產物的總靜止質量。'],
    },
    {
      kind: 'choice',
      id: 'sun',
      prompt: '太陽核心把氫逐步變成氦並釋放能量。這些能量從哪裡來？',
      options: [
        { id: 'burn', label: '氫和氧燃燒的化學能', feedback: '燃燒會重組分子，能改變原子核中的質子數嗎？' },
        { id: 'mass', label: '核融合的質量差' },
        { id: 'light', label: '表面吸收外界星光後再發射', feedback: '太陽的能量主要在核心產生。' },
      ],
      answer: 'mass',
      explanation: '核融合後產物的總靜止質量較小，差額對應到釋出的能量。',
      guide: [
        {
          kind: 'concept',
          id: 'contrast',
          title: '比較反應前後',
          body: ['反應前是多個輕核，反應後形成更重的核。比較全部粒子的總靜止質量，看看差額去了哪裡。'],
        },
      ],
    },
  ],
};

export default lesson;
