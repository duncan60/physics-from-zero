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
      kind: 'sim',
      id: 'clock',
      sim: 'light-clock',
      prompt: '兩面鏡子上下相對。光從下鏡出發，碰到上鏡再回來算一拍。船內看到光直上直下。從地球看，鏡子跟著船往右移，光要怎麼走才能碰到鏡子？',
    },
    {
      kind: 'choice',
      id: 'tick',
      prompt: '甲、乙兩艘船各帶一座相同的光鐘。兩船相對地球等速直線飛行，甲的速率是光速的 40%，乙是 70%。從地球測量，哪一座光鐘走一拍需要較長時間？',
      options: [
        { id: 'short', label: '甲船的光鐘', feedback: '想像光從下鏡飛到上鏡。哪艘船的鏡子往前移得更多，讓光走的斜線更長？' },
        { id: 'long', label: '乙船的光鐘' },
        { id: 'same', label: '兩座一樣久', feedback: '光速相同。從地球測量，兩座光鐘裡的光走的路程也相同嗎？' },
      ],
      answer: 'long',
      explanation: '乙船較快。從地球測量，乙船的光走的斜線更長，光速卻相同，所以每拍所需時間更長。移動的鐘在地球參考系裡走得較慢，稱為時間膨脹。',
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
