// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { StationReview } from '../../lib/types';

const review: StationReview = {
  stationId: 6,
  points: [
    '光在均勻介質中沿直線傳播。物體發出或反射的光進入眼睛，我們才看得見。',
    '入射角、反射角和折射角都從法線量起。平面鏡成等大的虛像。',
    '光從高折射率射往低折射率介質，入射角超過臨界角才會全反射。',
    '凸透鏡可會聚平行光，凹透鏡使它發散。實像可投影在屏幕上。',
    '近視用凹透鏡，遠視用凸透鏡。白光可以經過三稜鏡分解成光譜。',
  ],
  formulas: [
    { name: '光在真空中走的距離', formula: '在真空中，距離（公里）約為 300000 × 時間（秒）' },
    { name: '反射定律', formula: '反射角 = 入射角' },
    { name: '平面鏡', formula: '像到鏡面的距離 = 物體到鏡面的距離' },
    { name: '折射率', formula: '折射率 = 真空光速 ÷ 介質中的光速' },
    { name: '光波', formula: '光速 = 頻率 × 波長' },
  ],
  traps: [
    { wrong: '反射角從鏡面量起。', right: '先畫垂直鏡面的法線，從法線量角度。' },
    { wrong: '光進入玻璃就一定改變方向。', right: '垂直入射時速度仍可改變，方向不變。' },
    { wrong: '只要用凸透鏡就能放大。', right: '物體在兩倍焦距以外，得到的是縮小的實像。' },
    { wrong: '紅紙永遠呈現紅色。', right: '要有紅光照到紙上，紅紙才能反射紅光。' },
  ],
  steps: [
    {
      kind: 'number',
      id: 'laser',
      prompt: '用第 4 站回聲測距的原理，在太空中改用雷射。太空船和反射板相對靜止，從發出光脈衝到收到反射光共花 0.02 秒。真空光速每秒 30 萬公里，反射板距太空船幾公里？',
      answer: 3000,
      unit: '公里',
      wrongAnswers: [
        { value: 6000, feedback: '你算出了來回的總路程。和回聲測距一樣，光走了幾段相同的距離？' },
      ],
      explanation: '就像聲音傳到牆面再返回，光也走了兩趟。單程時間 0.01 秒，乘上每秒 30 萬公里 得 3000 公里。',
      guide: [
        {
          kind: 'number',
          id: 'half',
          prompt: '去回各占一半，單程幾秒？',
          answer: 0.01,
          unit: '秒',
          explanation: '把這段時間乘上每秒前進的距離。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'light',
      prompt: '光線與鏡面夾 35 度。反射光與法線夾幾度？',
      answer: 55,
      unit: '度',
      wrongAnswers: [
        { value: 35, feedback: '35 度是入射光和鏡面的夾角。先畫出垂直鏡面的法線，入射光和法線之間還有幾度？' },
      ],
      explanation: '入射角為 90 − 35 = 55 度。反射角與它相等。',
    },
    {
      kind: 'choice',
      id: 'fiber',
      prompt: '哪一個情況可以發生全反射？水到空氣的臨界角約為 48.8 度。',
      options: [
        { id: 'low', label: '水射向空氣，入射角 25 度', feedback: '光從水射向空氣，方向符合條件。再比較 25 度和臨界角，入射角夠大嗎？' },
        { id: 'high', label: '水射向空氣，入射角 60 度' },
        { id: 'air', label: '空氣射向水，入射角達到 80 度', feedback: '入射角確實很大。要發生全反射，光得從折射率較大的一側出發，空氣和水哪邊較大？' },
      ],
      answer: 'high',
      explanation: '從折射率較大的水射向空氣，而且入射角大於臨界角，才會全反射。',
    },
    {
      kind: 'number',
      id: 'index',
      prompt: '某透明介質中的光速為每秒 24 萬公里。真空光速取每秒 30 萬公里。這種介質的折射率是多少？',
      answer: 1.25,
      wrongAnswers: [
        { value: 0.8, feedback: '這是介質光速占真空光速的比例。折射率要比較真空光速是介質光速的幾倍，分子是哪一個？' },
      ],
      explanation: '用相同單位相除，30 ÷ 24 = 1.25。',
    },
    {
      kind: 'choice',
      id: 'project',
      prompt: '自製投影機用焦距 8 公分的凸透鏡，想在牆上得到放大的清晰實像。物體應放在哪裡？',
      options: [
        { id: 'middle', label: '離透鏡 12 公分' },
        { id: 'near', label: '離透鏡只有 4 公分', feedback: '小於焦距時確實能看到放大的虛像。要在牆面上投影，光線需要實際相交嗎？' },
        { id: 'far', label: '離透鏡 24 公分遠', feedback: '這個距離能形成實像。但物體離透鏡超過兩倍焦距時，像比物體大還是小？' },
      ],
      answer: 'middle',
      explanation: '物距要大於一倍焦距又小於兩倍焦距。12 公分在 8 和 16 公分之間。',
      guide: [
        {
          kind: 'number',
          id: 'twice',
          prompt: '焦距 8 公分，兩倍焦距是多少公分？',
          answer: 16,
          unit: '公分',
          explanation: '選擇介於焦距與兩倍焦距之間的物距。',
        },
      ],
    },
    {
      kind: 'match',
      id: 'vision',
      prompt: '依照光路選出對應的裝置。',
      pairs: [
        { left: '矯正看遠時過早會聚', right: '凹透鏡' },
        { left: '讓平行光會聚到焦點', right: '凸透鏡' },
        { left: '產生等大正立的鏡像', right: '平面鏡' },
      ],
      explanation: '過早會聚時要先發散光束。平面鏡靠反射成像。',
    },
    {
      kind: 'choice',
      id: 'blue',
      prompt: '一個理想濾片只通過藍光。用白光照射，從另一側透過濾片看光源，會看到什麼顏色？',
      options: [
        { id: 'red', label: '紅色，因為波長較長', feedback: '紅光的波長確實較長。這片濾片只讓特定顏色通過，紅光能到達另一側嗎？' },
        { id: 'white', label: '仍是完整的白光', feedback: '入射的確實是白光。經過濾片後，原本組成白光的各種顏色都還在嗎？' },
        { id: 'blue', label: '藍色' },
      ],
      answer: 'blue',
      explanation: '只有穿過濾片的藍光能從另一側進入眼睛。',
    },
  ],
};

export default review;
