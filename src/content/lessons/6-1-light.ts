// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-1',
  title: '光怎麼到達眼睛',
  steps: [
    {
      kind: 'choice',
      id: 'read',
      prompt: '房間沒有窗戶，所有光源都關掉。桌上放著一本普通的白色筆記本。等眼睛適應後，能看清封面嗎？',
      options: [
        { id: 'dark', label: '仍然看不見' },
        { id: 'white', label: '白色表面自己會發光', feedback: '白紙白天看起來亮，照著它的光從哪裡來？' },
        { id: 'eyes', label: '眼睛會射出光來探測物體', feedback: '想想相機遮住鏡頭時，還能收到外面的光嗎？' },
      ],
      answer: 'dark',
      explanation: '白紙靠反射光被看見。完全沒有光進入眼睛，就無法看見它。',
      guide: [
        {
          kind: 'concept',
          id: 'path',
          title: '畫一條光的路',
          body: ['開燈時，光先從燈到紙，再從紙到眼睛。關掉唯一的燈，第一段路還有光嗎？'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'line',
      title: '用直線追蹤光',
      body: ['在均勻的空氣中，光沿直線前進。物體擋住光，後方照不到光的區域就形成影子。', '小孔也能選出光線。物體頂端的光穿過小孔後繼續向下，底端的光則向上，於是在後方的屏幕上形成倒像。'],
    },
    {
      kind: 'choice',
      id: 'pin',
      prompt: '把一支筆直立在小孔前，筆尖比小孔高，筆尾比小孔低。在小孔後方的屏幕上，筆尖的像在筆像的哪一端？',
      options: [
        { id: 'top', label: '上方，光不會改變方向', feedback: '把筆尖和小孔連成直線，再延長到屏幕。' },
        { id: 'bottom', label: '在下方' },
        { id: 'middle', label: '所有的光都留在小孔中央', feedback: '穿過小孔後，光線還會繼續前進。' },
      ],
      answer: 'bottom',
      explanation: '筆尖比小孔高，光線向下穿過小孔，繼續向下到達屏幕。',
    },
    {
      kind: 'concept',
      id: 'speed',
      title: '光在真空中有多快？',
      body: ['真空中的光速約為每秒 30 萬公里。用公里和秒算時，距離 = 300000 × 時間。', '光在真空中也能傳播。太空人能用無線電聯絡，因為無線電波和可見光都是電磁波。'],
    },
    {
      kind: 'number',
      id: 'moon',
      prompt: '假設地月距離是 39 萬公里。月球發出的無線電訊號單程到地球要幾秒？光速取每秒 30 萬公里。',
      answer: 1.3,
      unit: '秒',
      wrongAnswers: [
        { value: 2.6, feedback: '這是來回的時間。題目中的訊號到達地球後就停止計時。' },
      ],
      explanation: '每秒走 30 萬公里，39 ÷ 30 = 1.3 秒。',
      guide: [
        {
          kind: 'number',
          id: 'part',
          prompt: '先走 30 萬公里，距離 39 萬公里還差幾萬公里？',
          answer: 9,
          unit: '萬公里',
          explanation: '剩下的 9 萬公里只需一秒的一部分。',
        },
      ],
    },
    {
      kind: 'formula',
      id: 'sun',
      prompt: '陽光從太陽到地球約需 500 秒。光速取每秒 30 萬公里，1 億公里是 10000 萬公里，日地距離約是幾億公里？',
      tiles: ['500', '÷', '30', '×', '10000', '+', '−'],
      accepted: [['30', '×', '500', '÷', '10000'], ['30', '÷', '10000', '×', '500'], ['500', '÷', '10000', '×', '30']],
      wrongForms: [
        { tokens: ['30', '×', '500'], feedback: '你算到的是萬公里，還要換成億公里。' },
        { tokens: ['500', '÷', '30'], feedback: '每秒都會再走 30 萬公里。經過的時間越長，距離應該怎麼累積？' },
      ],
      answer: 1.5,
      unit: '億公里',
      wrongAnswers: [
        { value: 150000000, feedback: '這是公里數，輸入框用的是億公里。' },
      ],
      explanation: '先算光在 500 秒內走過的距離，再換成億公里。30 × 500 ÷ 10000 = 1.5，所以日地距離約 1.5 億公里。',
    },
  ],
};

export default lesson;
