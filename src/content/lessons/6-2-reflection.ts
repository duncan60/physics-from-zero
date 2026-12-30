// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-2',
  title: '反射與平面鏡',
  steps: [
    {
      kind: 'concept',
      id: 'normal',
      title: '角度要從哪裡量？',
      body: ['在光打到鏡面的位置畫一條垂直鏡面的線，叫法線。入射光和法線的夾角叫入射角，反射光和法線的夾角叫反射角。', '反射定律告訴我們，反射角等於入射角。兩條光線和法線在同一平面上。'],
    },
    {
      kind: 'sim',
      id: 'reflection',
      sim: 'reflection',
      prompt: '調整入射角，觀察虛線兩側的光路。把入射角調到零，光會往哪裡回去？',
    },
    {
      kind: 'number',
      id: 'surface',
      prompt: '光線跟平面鏡的鏡面夾 25 度，反射角是幾度？',
      answer: 65,
      unit: '度',
      wrongAnswers: [
        { value: 25, feedback: '這是光線與鏡面的夾角。法線垂直鏡面，從法線量起，還差幾度才湊滿直角？' },
      ],
      explanation: '法線和鏡面垂直，入射角是 90 − 25 = 65 度，反射角也是 65 度。',
      guide: [
        {
          kind: 'number',
          id: 'corner',
          prompt: '鏡面和法線組成一個直角，總共幾度？',
          answer: 90,
          unit: '度',
          explanation: '光線把這個直角分成兩部分。',
        },
        { kind: 'concept', id: 'surface-idea', title: '從哪條線量？', body: ['畫一條光線把直角分成兩個角，標上已知的那個角。另一個角才是從法線量的角度，反射時哪個角保持一樣大？'] },
      ],
    },
    {
      kind: 'choice',
      id: 'paper',
      prompt: '白紙表面有很多微小的凹凸。不同位置反射的光往不同方向走，為什麼？',
      options: [
        { id: 'broken', label: '粗糙表面不遵守反射定律', feedback: '反射光確實分散了。把紙面放大，每一小塊都有自己的法線，這些法線都朝同一方向嗎？' },
        { id: 'local', label: '各處法線方向不同' },
        { id: 'light', label: '紙張吸光後會向四周自行發光', feedback: '紙張確實會吸收一部分光。關掉唯一的燈，普通白紙還會繼續照亮周圍嗎？' },
      ],
      answer: 'local',
      explanation: '各小面仍遵守反射定律，但各處法線不同，合起來形成漫反射。',
    },
    {
      kind: 'concept',
      id: 'virtual',
      title: '鏡中的人在哪裡？',
      body: ['平面鏡反射的光進入眼睛。把這些光線往鏡後反向延長，看起來像從一個位置發出。光線實際上沒有在那裡相交，這叫虛像。', '平面鏡的像和物體等大，像到鏡面的垂直距離等於物體到鏡面的垂直距離。'],
    },
    {
      kind: 'number',
      id: 'mirror',
      prompt: '小明原本離平面鏡 3 公尺，朝鏡面走近 1 公尺。現在小明和自己的像相距多遠？',
      answer: 4,
      unit: '公尺',
      wrongAnswers: [
        { value: 2, feedback: '你量到小明和鏡面之間的距離了。從鏡面到鏡後的像，還要加上多長的一段？' },
      ],
      explanation: '小明離鏡面 2 公尺，像在鏡後 2 公尺，合計 4 公尺。',
      guide: [
        {
          kind: 'number',
          id: 'walk',
          prompt: '小明走近後，離鏡面還有幾公尺？',
          answer: 2,
          unit: '公尺',
          explanation: '鏡後的像離鏡面也有這麼遠。',
        },
      ],
    },
  ],
};

export default lesson;
