// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { StationReview } from '../../lib/types';

const review: StationReview = {
  stationId: 5,
  points: [
    '電子帶負電。摩擦可轉移電子，封閉系統的總電荷守恆。',
    '穩定電流需要完整回路。電荷通過用電器時，電能會轉換成其他形式。',
    '串聯電流相同，並聯電壓相同。分岔前的電流等於各支路電流之和。',
    '功率表示每秒轉換的能量。一度電等於 1 kWh。',
    '電流產生磁場。改變穿過線圈的磁通量可以產生感應電動勢。',
  ],
  formulas: [
    { name: '穩定電流', formula: '電流（A）= 通過的電荷量（C）÷ 時間（秒）' },
    { name: '歐姆定律', formula: '溫度固定的歐姆電阻，電壓（V）= 電流（A）× 電阻（Ω）' },
    { name: '串聯電阻', formula: '等效電阻 = 各段電阻之和' },
    { name: '直流電功率', formula: '功率（W）= 電壓（V）× 電流（A）' },
    { name: '用電量', formula: '耗電度數（kWh）= 固定功率（kW）× 時間（小時）' },
  ],
  traps: [
    { wrong: '帶電棒吸引的物體一定帶異號電。', right: '中性物體也可能因為極化而被吸引。' },
    { wrong: '電流流過燈泡就被用光。', right: '穩定時每秒進出的電荷量相同。燈泡將電能轉成光和熱。' },
    { wrong: '並聯多一條路，總電阻會加大。', right: '多接一個有限正電阻並聯，固定電壓下總電流增大，等效電阻減小。' },
    { wrong: '把磁鐵留在線圈裡就能持續發電。', right: '要改變磁通量才能產生感應電動勢。' },
  ],
  steps: [
    {
      kind: 'choice',
      id: 'rod',
      prompt: '塑膠棒和布原本都呈電中性，互相摩擦後塑膠棒帶負電。若只有電子在棒和布之間轉移，布有什麼變化？',
      options: [
        { id: 'gain', label: '也得到電子，帶負電', feedback: '塑膠棒確實得到了電子。只有棒和布互相交換電荷，棒上多出來的電子從哪裡來？' },
        { id: 'loss', label: '失去電子，帶正電' },
        { id: 'neutral', label: '一樣中性，電荷由摩擦產生', feedback: '棒和布起初都中性。兩者的總電荷要守恆，棒多了負電，布上的淨電量能保持原樣嗎？' },
      ],
      answer: 'loss',
      explanation: '棒多出的電子來自布，布失去負電荷後帶正電。',
    },
    {
      kind: 'number',
      id: 'wire',
      prompt: '一段導線 8 秒內通過 20 C 電荷。平均電流是多少？',
      answer: 2.5,
      unit: 'A',
      wrongAnswers: [
        { value: 160, feedback: '你把電荷量和時間相乘了。要把通過的電荷平均分給每一秒，該用什麼運算？' },
        { value: 0.4, feedback: '你把時間除以電荷量，算出每庫侖需要幾秒。電流要看每秒通過幾庫侖，哪個數應放在分子？' },
      ],
      explanation: '每秒平均通過 20 ÷ 8 = 2.5 C。',
    },
    {
      kind: 'formula',
      id: 'motor',
      prompt: '直流馬達接在 9 V 電源上，電流 3 A。馬達等速提升重物，每秒增加 15 J 的重力位能。其餘能量都變成熱，發熱功率是多少？',
      tiles: ['3', '9', '÷', '15', '×', '−', '+'],
      accepted: [['9', '×', '3', '−', '15']],
      wrongForms: [
        { tokens: ['9', '×', '3'], feedback: '你算出了電源提供的功率。每秒有一部分能量用來提升重物，還剩多少能量能變成熱？' },
      ],
      answer: 12,
      unit: 'W',
      explanation: '電源輸入 9 × 3 = 27 W。根據第 3 站的能量守恆，每秒有 15 J 變成重力位能，剩下 27 − 15 = 12 J 變成熱，發熱功率是 12 W。',
    },
    {
      kind: 'number',
      id: 'parallel',
      prompt: '12 Ω 和 6 Ω 的電阻並聯在 12 V 電源上。總電流是多少？',
      answer: 3,
      unit: 'A',
      wrongAnswers: [
        { value: 1, feedback: '這是 12 Ω 那一路的電流。另一條支路也接在 12 V 上，還會流過多少電流？' },
        { value: 2, feedback: '這是 6 Ω 那一路的電流。另一條支路也接通了，電源還要供應多少電流？' },
      ],
      explanation: '兩路分別通過 12 ÷ 12 = 1 A 和 12 ÷ 6 = 2 A，總共 3 A。',
      guide: [
        {
          kind: 'number',
          id: 'branch',
          prompt: '先看 12 Ω 那一路，兩端有 12 V。流過多少安培？',
          answer: 1,
          unit: 'A',
          explanation: '再求另一條支路的電流，最後相加。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'dryer',
      prompt: '1.2 kW 的吹風機每天開 15 分鐘，連用 10 天共花幾度電？',
      answer: 3,
      unit: '度',
      wrongAnswers: [
        { value: 180, feedback: '每天使用的分鐘數和天數都用上了。功率的單位是千瓦，計算度數時 15 分鐘等於幾小時？' },
      ],
      explanation: '每天用 0.25 小時，共 2.5 小時。1.2 × 2.5 = 3 度。',
      guide: [
        {
          kind: 'number',
          id: 'minutes',
          prompt: '15 分鐘占一小時的多少？可以填小數或分數。',
          answer: 0.25,
          explanation: '15 ÷ 60 = 0.25。先算十天的總時數。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'coil',
      prompt: '閉合線圈連著電流計。哪個操作能讓指針在操作期間偏轉？',
      options: [
        { id: 'move', label: '把磁鐵沿軸向抽出' },
        { id: 'strong', label: '較強的磁鐵已固定，指針穩定後繼續保持不動', feedback: '磁鐵越強，穿過線圈的磁場確實可能越強。固定後，穿過線圈的磁通量還在變嗎？' },
        { id: 'together', label: '磁鐵與線圈相對固定，一起在無其他磁場處平移', feedback: '磁鐵和線圈都移動了。兩者的相對位置和方向始終不變，穿過線圈的磁通量有改變嗎？' },
      ],
      answer: 'move',
      explanation: '抽出磁鐵使穿過線圈的磁通量改變，閉合回路中有感應電流。',
    },
    {
      kind: 'match',
      id: 'devices',
      prompt: '把每一種現象配到最直接的原因。',
      pairs: [
        { left: '磁針在通電線旁偏轉', right: '電流產生磁場' },
        { left: '電暖器發熱', right: '電阻將電能轉為內能' },
        { left: '轉動手搖發電機產生電壓', right: '電磁感應' },
      ],
      explanation: '同樣用到導線，有的利用電流產生磁場，有的靠磁通量改變產生電壓。',
    },
  ],
};

export default review;
