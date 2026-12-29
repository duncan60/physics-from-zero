// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-1',
  title: '波是怎麼傳的',
  steps: [
    {
      kind: 'choice',
      id: 'ribbon',
      prompt: '把長繩水平拉直，中間綁一小段紅線。你在左端快速上下抖一下，繩子上有個凸起往右跑。凸起經過紅線時，紅線會怎麼動？',
      options: [
        { id: 'travel', label: '跟著凸起一路跑到右端', feedback: '凸起確實在往右跑。想想看，紅線綁住的那一小段繩子，會一路換到繩尾嗎？' },
        { id: 'rise', label: '上下動一下，回到原位' },
        { id: 'fixed', label: '綁得很緊，所以完全不動', feedback: '紅線和繩子綁在一起。凸起經過時，紅線下面那一小段繩子有被抬高嗎？' },
      ],
      answer: 'rise',
      explanation: '一小段繩子拉動旁邊一段，凸起就傳了出去。紅線跟著原來那段繩子上下動，沒有一路跑到繩尾。',
      guide: [
        { kind: 'concept', id: 'stadium', title: '想像看台上的人浪', body: ['觀眾依序站起來、坐下去。整排看起來有個波往旁邊跑。'] },
        { kind: 'choice', id: 'seat', prompt: '輪到你做人浪，坐下時你在哪裡？', options: [
          { id: 'own', label: '原來的座位' },
          { id: 'end', label: '這一排最右邊的座位', feedback: '一個人站起來後，輪到旁邊的人站。你需要離開座位嗎？' },
        ], answer: 'own', explanation: '傳出去的是起伏的樣子。再想想紅線像哪一位觀眾。' },
      ],
    },
    {
      kind: 'concept',
      id: 'parts',
      title: '把連續的繩波拍下來',
      body: [
        '不停上下抖動繩端，就能送出一連串的波。波會傳遞能量。繩子上下振動，波向右傳，兩個方向垂直，這叫橫波。',
        '照片上最高處是波峰，最低處是波谷。從沒抖動時的中線量到波峰，這段高度叫振幅。相鄰兩個波峰間的水平距離叫波長。',
      ],
    },
    {
      kind: 'sim',
      id: 'rope',
      sim: 'rope-wave',
      prompt: '先把時間往前拉，看著紅點和波峰。再分別改變振幅和波長，看看哪一個讓波變高，哪一個讓波峰靠得更近。',
    },
    {
      kind: 'number',
      id: 'amplitude',
      prompt: '一條繩子上下對稱地振動。照片上，波峰比波谷高 12 公分。振幅是多少？',
      unit: '公分', answer: 6,
      wrongAnswers: [
        { value: 12, feedback: '你量的是波谷到波峰的全長。找振幅時，尺的起點要放在哪裡？' },
        { value: 24, feedback: '12 公分裡已經有中線上、下兩段了。需要再加一次嗎？' },
      ],
      explanation: '波峰和波谷各離中線一樣遠，合起來是兩個振幅。12 ÷ 2 = 6 公分。',
      guide: [
        { kind: 'number', id: 'halves', prompt: '從波谷到中線，再從中線到波峰，一共走過幾段一樣長的距離？', answer: 2, unit: '段', explanation: '全長有兩段。振幅只量其中一段。' },
      ],
    },
    {
      kind: 'number',
      id: 'gaps',
      prompt: '沿著水平尺看同一張照片，連續三個波峰在 1、5、9 公尺處。波長是多少？',
      answer: 4, unit: '公尺',
      wrongAnswers: [
        { value: 8, feedback: '你量了第一個到第三個波峰。中間還隔著一個波峰，這段路包含幾個波長？' },
        { value: 5, feedback: '5 是第二個波峰的位置。第一個波峰是在尺的零點嗎？' },
      ],
      explanation: '相鄰波峰的間距是 5 − 1 = 4 公尺。再量下一段，9 − 5 也是 4 公尺。',
      guide: [
        { kind: 'number', id: 'intervals', prompt: '三根路燈排成一直線。從第一根走到第三根，走過幾個間隔？', unit: '個', answer: 2, explanation: '三個位置之間有兩個間隔。從第一個波峰到第三個也是如此。' },
      ],
    },
    {
      kind: 'choice',
      id: 'taller',
      prompt: '兩張繩波照片中，相鄰波峰都相隔 2 公尺。第二張的波峰離中線更遠。哪個量變大了？',
      options: [
        { id: 'amplitude', label: '振幅' },
        { id: 'length', label: '波長', feedback: '看波長要沿著尺水平量。兩張照片的波峰間距有改變嗎？' },
        { id: 'both', label: '振幅和波長都變大', feedback: '波確實變高了。再看相鄰波峰的位置，水平方向也有拉開嗎？' },
      ],
      answer: 'amplitude',
      explanation: '從中線往上量的振幅變大了，水平量到的波長仍是 2 公尺。',
    },
  ],
};

export default lesson;
