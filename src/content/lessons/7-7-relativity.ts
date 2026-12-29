// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-7',
  title: '光速與時間',
  steps: [
    {
      kind: 'choice',
      id: 'ship',
      prompt: '太空船相對地球以一半光速直線前進。船頭向前送出一道光。地球上的人測得這道光在真空中的速度是多少？',
      options: [
        { id: 'add', label: '光速的一倍半', feedback: '把球從車上向前丟的加法，在接近光速時還適用嗎？' },
        { id: 'c', label: '一倍光速' },
        { id: 'less', label: '只剩一半光速', feedback: '題目問的是地球觀察者量到的光速，和兩者的間距變化率不同。' },
      ],
      answer: 'c',
      explanation: '狹義相對論的出發點之一，是所有慣性觀察者測得的真空光速都相同。',
      guide: [
        {
          kind: 'concept',
          id: 'observers',
          title: '先認清誰在測量',
          body: ['在太空船內量，真空中的光每秒約走 30 萬公里。改由地球上的人用自己的尺和鐘量，真空光速仍相同。'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'clock',
      title: '用光做一座鐘',
      body: ['想像太空船裡有兩面上下相對的鏡子。一束光從下方出發，碰到上方鏡子再回來，算作一拍。', '在船內看，光直上直下。在地球看，船水平移動，光要斜著走才能碰到移動中的鏡子。地球觀察者量到的光路較長。'],
    },
    {
      kind: 'choice',
      id: 'tick',
      prompt: '同一拍裡，地球觀察者量到的光路較長，兩邊測得光速相同。地球量到這一拍所需的時間如何？',
      options: [
        { id: 'long', label: '比較長' },
        { id: 'same', label: '光速相同，所以時間完全相同', feedback: '別忘了兩邊量到的光路長度不同。' },
        { id: 'short', label: '船在前進，光會比較快回來', feedback: '用時間等於路程除以速率，代入較長的路程。' },
      ],
      answer: 'long',
      explanation: '相同速率走較長的路，需要較多時間。地球觀察者判斷這座移動的鐘走得較慢，稱為時間膨脹。',
    },
    {
      kind: 'number',
      id: 'factor',
      prompt: '換一次航行。這次地球量到每拍的光路是船內的 1.25 倍。船鐘走了 8 秒，地球參考系裡這段過程經過幾秒？',
      answer: 10,
      unit: '秒',
      wrongAnswers: [
        { value: 6.4, feedback: '地球量到的光路較長，算出的時間應大於還是小於 8 秒？' },
      ],
      explanation: '光速相同，時間比例就等於光路比例。8 × 1.25 = 10 秒。',
      guide: [
        {
          kind: 'number',
          id: 'single',
          prompt: '這次航行中，船上每拍 1 秒，地球量得每拍的光路是船內的 1.25 倍。地球量得一拍幾秒？',
          answer: 1.25,
          unit: '秒',
          explanation: '再把每一拍的時間乘上總拍數。',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'frame',
      title: '船裡的人會覺得自己變慢嗎？',
      body: ['在自己的參考系裡，手錶、心跳和其他物理過程都很正常。比較不同觀察者的測量結果，先說清楚由誰量、量哪兩件事之間的時間。', '日常速度遠小於光速，時間膨脹很小。描述自行車和公車時，前幾站的運動規律已經很好用。'],
    },
    {
      kind: 'match',
      id: 'connect',
      prompt: '把一路學到的現象配到合適的物理概念。',
      pairs: [
        { left: '自行車煞車時輪圈發熱', right: '機械能轉為內能' },
        { left: '光穿過稜鏡後分色', right: '色散' },
        { left: '金屬被光照射而逸出電子', right: '光電效應' },
        { left: '高速移動的鐘在地球參考系走得較慢', right: '時間膨脹' },
      ],
      explanation: '追蹤能量、畫出光路、比較測量者，都是把日常現象和物理規律連起來的方法。',
    },
  ],
};

export default lesson;
