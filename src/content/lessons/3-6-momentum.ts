// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '3-6',
  title: '動量與衝量',
  steps: [
    {
      kind: 'concept',
      id: 'direction',
      title: '同樣快，接球的方向卻不同',
      body: [
        '從左邊飛來的球會把手往右推，從右邊飛來就相反。要描述這個差別，可以用動量。',
        '動量 = 質量 × 速度，單位是公斤·公尺/秒。在同一直線上，先選好正方向。這一課往右為正，往左為負。',
      ],
    },
    {
      kind: 'number',
      id: 'left-puck',
      prompt: '一個 2 公斤的滑塊在冰面上往左滑，每秒滑 3 公尺。往右為正，它的動量是多少？',
      answer: -6,
      unit: '公斤·公尺/秒',
      wrongAnswers: [
        { value: 6, feedback: '大小對了。右邊是正方向，往左的速度要用哪個符號？' },
        { value: 9, feedback: '你可能用了 3-2 的動能公式。算動量時，速度要乘幾次？' },
      ],
      explanation: '往左的速度是 −3 公尺/秒，動量是 2 ×（−3）= −6 公斤·公尺/秒。負號告訴我們方向。',
      guide: [
        { kind: 'number', id: 'signed-speed', prompt: '往右記成正的，往左每秒 3 公尺，速度要填多少？', answer: -3, unit: '公尺/秒', explanation: '往左記成 −3。乘上正的質量，方向不會變。' },
      ],
    },
    {
      kind: 'choice',
      id: 'reverse',
      prompt: '滑塊撞到擋板後，改成往右滑，速率和原來一樣。比較碰撞前後，動能和動量怎麼變？',
      options: [
        { id: 'same', label: '兩者都沒變，因為一樣快', feedback: '速率沒變，動能就沒變。動量的正負號也一樣嗎？' },
        { id: 'momentum', label: '動能不變，動量反向' },
        { id: 'both', label: '動能、動量都從負變正', feedback: '動量確實從負變正。算動能時，負的速度乘以自己，結果是正的還是負的？' },
      ],
      answer: 'momentum',
      explanation: '動能只看質量和速率，兩次都是 9 J。動量有方向，從 −6 變成 +6 公斤·公尺/秒。',
    },
    {
      kind: 'concept',
      id: 'impulse',
      title: '力推了多久？',
      body: [
        '力乘上作用時間叫衝量。力會變時，用這段時間的平均力。單位是牛頓·秒，1 牛頓·秒等於 1 公斤·公尺/秒。',
        '合力的衝量 = 最後的動量 − 一開始的動量。沿直線計算時，力和動量都要帶方向。',
      ],
    },
    {
      kind: 'number',
      id: 'rebound',
      prompt: '滑塊反彈，動量從 −6 變成 +6 公斤·公尺/秒。往右為正，合力給滑塊的衝量是多少？',
      answer: 12,
      unit: '牛頓·秒',
      wrongAnswers: [
        { value: 0, feedback: '兩次動量的大小的確相同。先把它們標在數線上，從負的那一點往右走到正的那一點，要走多遠？' },
        { value: 6, feedback: '這能讓滑塊剛好停下來。接著還要讓它往右滑，還差哪一段？' },
        { value: -12, feedback: '變化的大小對了。滑塊從往左改成往右，合力把它推向哪一邊？' },
      ],
      explanation: '最後減掉一開始，6 −（−6）= 12 牛頓·秒。先往右推到停，再往右推到原來的速率。',
      guide: [
        { kind: 'number', id: 'stop-first', prompt: '先從 −6 公斤·公尺/秒 變成 0，這一段的動量變化是多少？', answer: 6, unit: '公斤·公尺/秒', explanation: '0 −（−6）= 6。還有從 0 到 +6 的第二段，變化方向相同。' },
      ],
    },
    {
      kind: 'formula',
      id: 'push-time',
      prompt: '滑塊在水平直軌上受到向右的固定合力 8 N，持續 3 秒，這段時間的位移是往右 9 公尺。往右為正，合力的衝量是多少？',
      tiles: ['9', '×', '8', '÷', '3'],
      accepted: [['8', '×', '3']],
      wrongForms: [
        { tokens: ['8', '×', '9'], feedback: '力乘沿力方向的位移算出來是功。看看衝量的單位「牛頓·秒」，哪個數字是秒？' },
      ],
      answer: 24,
      unit: '牛頓·秒',
      wrongAnswers: [{ value: 72, feedback: '9 是向右位移的公尺數。看看你拼好的算式，這個力持續了幾秒？' }],
      explanation: '衝量是 8 × 3 = 24 牛頓·秒，動量增加了 24 公斤·公尺/秒。8 × 9 = 72 J 則是合力做的功。',
    },
    {
      kind: 'choice',
      id: 'catch',
      prompt: '接住同樣速度飛來的同一顆球，都讓球停下來。只看水平方向，忽略空氣阻力。接球時手跟著球往後退，讓球停下來的時間變長，平均作用力的大小會怎樣？',
      options: [
        { id: 'smaller', label: '變小' },
        { id: 'equal', label: '一樣大，因為動量變化相同', feedback: '需要的衝量確實相同。時間變長，力乘時間要維持一樣，力能不變嗎？' },
        { id: 'larger', label: '變大，因為接觸比較久', feedback: '如果力和時間都增加，衝量也會增加。兩次球從相同速度停下來，需要的衝量有差嗎？' },
      ],
      answer: 'smaller',
      explanation: '所需衝量相同，平均力的大小就和時間成反比。若停球時間變成兩倍，平均作用力大小就剩一半。',
    },
  ],
};

export default lesson;
