// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '3-7',
  title: '動量守恆',
  steps: [
    {
      kind: 'choice',
      id: 'skaters',
      prompt: '兩個原本站著不動的人在水平冰面上互推，忽略摩擦和空氣阻力。甲往右滑，乙往左滑。兩人的質量不同，什麼量的大小一定相同？',
      options: [
        { id: 'speed', label: '兩人的速率', feedback: '回想 2-3 的小船和球。大小相同的力推不同質量的人，產生的加速度一樣嗎？' },
        { id: 'momentum', label: '兩人的動量' },
        { id: 'acceleration', label: '互推時兩人的加速度', feedback: '兩人受到的力一樣大。用 2-1 的合力除以質量，分母一樣嗎？' },
      ],
      answer: 'momentum',
      explanation: '兩人受到大小相同、方向相反的力，作用時間也一樣，所以得到大小相同、方向相反的衝量。兩人都從靜止出發，最後動量大小就相同。',
    },
    {
      kind: 'concept',
      id: 'system',
      title: '把兩人圈在一起看',
      body: [
        '把兩人一起當成一個系統。兩人互推的力叫內力，造成的動量變化加起來是 0。圈外的物體施加的力叫外力。',
        '只看水平方向，如果外力的總衝量為 0，系統前後的總動量就相同，叫動量守恆。沿同一直線相加時，記得帶正負號。',
      ],
    },
    {
      kind: 'number',
      id: 'recoil',
      prompt: '兩人從靜止互推，水平外力總衝量為 0。往右為正，甲的動量是 +60 公斤·公尺/秒。乙的質量是 30 公斤，乙的速度是多少？',
      answer: -2,
      unit: '公尺/秒',
      wrongAnswers: [
        { value: 2, feedback: '速率對了。甲往右，乙要往哪邊滑，才能讓兩人的總動量仍然是零？' },
        { value: -60, feedback: '你找到了乙的動量。要從動量算回速度，還需要用到乙的哪個數字？' },
      ],
      explanation: '兩人總動量是 0，所以乙的動量是 −60 公斤·公尺/秒。乙的速度是 −60 ÷ 30 = −2 公尺/秒，也就是往左。',
      guide: [
        { kind: 'number', id: 'other-momentum', prompt: '先找乙的動量。甲有 +60 公斤·公尺/秒，要加上多少才能等於 0？', answer: -60, unit: '公斤·公尺/秒', explanation: '乙有 −60 公斤·公尺/秒。再用動量除以乙的質量。' },
      ],
    },
    {
      kind: 'concept',
      id: 'stick',
      title: '換兩台會黏在一起的滑車',
      body: [
        '甲車追上乙車，撞上後兩車扣在一起，就有了共同的速度。',
        '水平外力總衝量為 0 時，先把碰撞前兩車的動量加起來，再除以兩車的總質量，就能算出撞在一起後的速度。',
      ],
    },
    {
      kind: 'number',
      id: 'join',
      prompt: '甲車 2 公斤，以每秒 6 公尺向右撞上靜止的乙車（4 公斤），兩車扣在一起。水平外力總衝量為 0，往右為正。碰撞後共同的速度是多少？',
      answer: 2,
      unit: '公尺/秒',
      wrongAnswers: [
        { value: 3, feedback: '如果你把兩個速度直接取平均，想想看，兩車的質量相同嗎？' },
        { value: 12, feedback: '這是碰撞前的總動量。碰撞後，一共有幾公斤一起移動？' },
        { value: 6, feedback: '這是甲車原來的速度。現在同一份總動量要分給更多質量，速率會怎麼變？' },
      ],
      explanation: '乙原本靜止，總動量是 2 × 6 + 4 × 0 = 12 公斤·公尺/秒。兩車合計 6 公斤，共同速度是 12 ÷ 6 = 2 公尺/秒，向右。',
      guide: [
        { kind: 'number', id: 'before', prompt: '乙車原本的動量為 0。甲車 2 公斤，每秒往右滑 6 公尺，碰撞前兩車總動量是多少？', answer: 12, unit: '公斤·公尺/秒', explanation: '總動量是 12 公斤·公尺/秒。撞在一起後，這份動量由兩車共同擁有。' },
        { kind: 'number', id: 'combined-mass', prompt: '甲車 2 公斤，乙車 4 公斤，扣在一起後總質量是多少？', answer: 6, unit: '公斤', explanation: '總質量是 6 公斤。用總動量除以總質量，就得到共同速度。' },
      ],
    },
    {
      kind: 'choice',
      id: 'collision-energy',
      prompt: '剛才兩車碰撞前總動能是 36 J，扣在一起後是 12 J。水平外力總衝量為 0。這樣符合動量守恆嗎？',
      options: [
        { id: 'yes', label: '符合，動能可以減少' },
        { id: 'no', label: '不符合，總動能也應維持 36 J', feedback: '碰撞時車頭會變形，也會發出聲音。回想 3-4，這些能量還算在兩車平移的動能裡嗎？' },
        { id: 'lost', label: '不符合，兩車的總動量也會減少', feedback: '碰撞後兩車共 6 公斤，每秒往右滑 2 公尺。把它們相乘，再和碰撞前的總動量比較看看。' },
      ],
      answer: 'yes',
      explanation: '碰撞前後總動量都是 12 公斤·公尺/秒。少掉的 24 J 動能轉成內能、聲音等。動量守恆的碰撞也可能損失動能。',
    },
    {
      kind: 'number',
      id: 'head-on',
      prompt: '兩車迎面相撞後黏住。水平外力總衝量為 0，往右為正。甲車 2 公斤，每秒向右 3 公尺。乙車 3 公斤，每秒向左 2 公尺。黏住後的共同速度是多少？',
      answer: 0,
      unit: '公尺/秒',
      wrongAnswers: [
        { value: 2.4, feedback: '你把兩份動量的大小相加了。往左的那一份該帶哪個符號？' },
        { value: 0.5, feedback: '你可能取了兩車速度的平均。先看看兩車各自的質量乘上速度是多少。' },
      ],
      explanation: '甲的動量是 +6，乙的是 −6，總動量為 0。黏住後兩車速度相同，所以一起停下來。碰撞前總動量也為 0，那時兩車卻都在動。',
      guide: [
        { kind: 'number', id: 'oncoming', prompt: '只算乙車。往右為正，3 公斤的車每秒往左滑 2 公尺，動量是多少？', answer: -6, unit: '公斤·公尺/秒', explanation: '乙車的動量是 −6 公斤·公尺/秒。和甲車的動量相加時，要保留這個負號。' },
      ],
    },
  ],
};

export default lesson;
