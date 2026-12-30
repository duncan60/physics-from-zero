// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-6',
  title: '光的顏色與色散',
  steps: [
    {
      kind: 'choice',
      id: 'apple',
      prompt: '一張紅紙只反射紅光，其他可見光都吸收。在暗室中只用藍光照它，看起來如何？',
      options: [
        { id: 'red', label: '紙是紅的，仍然鮮紅', feedback: '這張紙在白光下確實呈紅色。換成只有藍光的光源，還有紅光能被它反射嗎？' },
        { id: 'black', label: '接近黑色' },
        { id: 'blue', label: '被藍光照就一定是藍色', feedback: '照到紙面的是藍光。要看見藍色，藍光還得進入眼睛，這張紙會反射它嗎？' },
      ],
      answer: 'black',
      explanation: '光源沒有紅光，紙又吸收藍光，幾乎沒有可見光進入眼睛。',
      guide: [
        {
          kind: 'concept',
          id: 'filter',
          title: '分兩次檢查',
          body: ['先列出光源有哪些顏色，再留下表面能反射的顏色。兩邊有重疊嗎？'],
        },
        { kind: 'concept', id: 'apple-idea', title: '把光送到眼睛', body: ['先用白光試想一次。紅光從燈到紙，再從紙到眼睛。換成藍光後，這兩段路徑還能接起來嗎？'] },
      ],
    },
    {
      kind: 'concept',
      id: 'rgb',
      title: '把光疊在一起',
      body: ['螢幕用紅、綠、藍三種色光刺激眼睛。適當強度的紅光和綠光疊在一起看起來是黃色，三種色光適當混合看起來是白色。', '混合顏料時，各種顏料會吸收部分入射光。調色盤和螢幕的混色結果可能不同。'],
    },
    {
      kind: 'choice',
      id: 'screen',
      prompt: '螢幕上一個白點由紅、綠、藍三個發光單元組成。只關掉藍色，剩下的紅、綠光混合後通常看起來像什麼？',
      options: [
        { id: 'yellow', label: '黃色' },
        { id: 'dark', label: '完全變黑', feedback: '少了一種光，亮度會降低。紅、綠兩個發光單元還在工作，眼睛完全收不到光嗎？' },
        { id: 'blue', label: '藍色更明顯', feedback: '藍色原本是白光的一部分。再看開關，藍色單元還有發光嗎？' },
      ],
      answer: 'yellow',
      explanation: '紅、綠色光以適當比例相加，會讓人看見黃色。',
    },
    {
      kind: 'concept',
      id: 'prism',
      title: '白光裡有很多頻率',
      body: ['白色陽光穿過玻璃三稜鏡時，各種頻率的光因折射率不同而偏折不同角度，分成光譜，叫色散。一般玻璃對紫光的偏折比紅光大。', '在真空中各色光速度相同。紅光波長較長、頻率較低，紫光波長較短、頻率較高。'],
    },
    {
      kind: 'number',
      id: 'ratio',
      prompt: '真空中，甲光波長 600 奈米，乙光波長 400 奈米。乙的頻率是甲的幾倍？',
      answer: 1.5,
      unit: '倍',
      wrongAnswers: [
        { value: 0.67, feedback: '你比較了兩個波長。乙的波長較短，在相同波速下，每秒通過的波峰較多還是較少？' },
      ],
      explanation: '兩束光速度相同。頻率和波長成反比，600 ÷ 400 = 1.5。',
      guide: [
        {
          kind: 'number',
          id: 'count',
          prompt: '長 1200 奈米的路段可以排下幾個 400 奈米的波長？',
          answer: 3,
          unit: '個',
          explanation: '同一段只能排下兩個 600 奈米的波長。比較兩者的個數。',
        },
      ],
    },
    {
      kind: 'match',
      id: 'colour',
      prompt: '把生活中的光學現象和主要原因配起來。',
      pairs: [
        { left: '三稜鏡展開太陽光譜', right: '各色光折射率不同' },
        { left: '白光下的葉子呈綠色', right: '反射的綠光較多' },
        { left: '螢幕顯示白色', right: '多種色光相加' },
      ],
      explanation: '先辨認光源，再追蹤不同色光經過物體後，哪些光到達眼睛。',
    },
  ],
};

export default lesson;
