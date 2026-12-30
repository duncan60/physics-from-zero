// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-3',
  title: '折射與全反射',
  steps: [
    {
      kind: 'choice',
      id: 'straw',
      prompt: '筷子斜插在水中，從側上方看，好像在水面折了一下。原因是什麼？',
      options: [
        { id: 'wet', label: '水把筷子泡彎了', feedback: '筷子看起來確實彎了。把它拿出水面，彎折立刻消失，改變的是筷子的形狀還是光經過的介質？' },
        { id: 'bend', label: '光在水面折射' },
        { id: 'eye', label: '眼睛在水裡看不清楚', feedback: '水確實影響了看到的影像。人站在空氣中，水下的光進入眼睛之前，先穿過哪兩種介質的交界？' },
      ],
      answer: 'bend',
      explanation: '筷子水下部分的光斜穿出水面時改變方向，眼睛沿直線回推，就會把位置看錯。',
      guide: [
        {
          kind: 'concept',
          id: 'follow',
          title: '從筷子尖端出發',
          body: ['光從水中來，穿過水面，再經過空氣到眼睛。光在這兩種介質中的速率不同。'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'index',
      title: '往法線靠，還是離開？',
      body: ['折射率 = 真空光速 ÷ 介質中的光速。光斜射進折射率較大的介質，折射光偏向法線。斜射進折射率較小的介質，若有折射光，就偏離法線。', '垂直入射時，即使光速改變，前進方向也不變。'],
    },
    {
      kind: 'sim',
      id: 'refraction',
      sim: 'refraction',
      prompt: '先讓光從空氣進入水，再把方向換成水到空氣。調高入射角，試著找出折射光消失的大約角度。',
    },
    {
      kind: 'concept',
      id: 'critical',
      title: '光出不去的時候',
      body: ['光從水往空氣走，入射角增加到約 48.8 度，折射光沿著水面前進。這個角度叫臨界角。', '超過臨界角，光全部反射回水中，叫全反射。光纖也可利用全反射把光限制在纖芯內。'],
    },
    {
      kind: 'formula',
      id: 'glass',
      prompt: '真空光速取每秒 30 萬公里，某玻璃的折射率是 1.5。光在這種玻璃中每秒走幾萬公里？',
      tiles: ['1.5', '×', '30', '÷', '−'],
      accepted: [['30', '÷', '1.5']],
      wrongForms: [
        { tokens: ['30', '×', '1.5'], feedback: '折射率是真空光速除以介質光速。現在要找分母，把 30 乘上 1.5 會比真空光速更小嗎？' },
      ],
      answer: 20,
      unit: '萬公里',
      wrongAnswers: [
        { value: 45, feedback: '你算出的速率超過真空光速了。玻璃的折射率大於 1，光在玻璃中應比真空中更快還是更慢？' },
      ],
      explanation: '介質光速 = 真空光速 ÷ 折射率，所以是 30 ÷ 1.5 = 20 萬公里/秒。',
    },
    {
      kind: 'choice',
      id: 'frequency',
      prompt: '一束單色光從空氣斜射進水。水裡光速較慢，跨過交界面時頻率不變。水裡的波長如何？',
      options: [
        { id: 'short', label: '變短' },
        { id: 'long', label: '變長，因為光走得慢', feedback: '光在水裡確實走得慢。相同時間內波峰數不變，卻排在更短的距離裡，相鄰波峰會更近還是更遠？' },
        { id: 'same', label: '跟頻率一樣都不變', feedback: '頻率確實不變。如果波長也不變，波速等於頻率乘波長，算出的波速還會下降嗎？' },
      ],
      answer: 'short',
      explanation: '回到第 4 站，波速 = 頻率 × 波長。頻率相同，波速變小，波長就變短。',
      guide: [
        {
          kind: 'concept',
          id: 'beat',
          title: '等一個週期',
          body: ['在同一段時間內，比較水裡和空氣中的光各走了多遠。一個週期走的距離就是波長。'],
        },
        { kind: 'concept', id: 'frequency-idea', title: '畫兩列波峰', body: ['在紙上畫兩條長度不同的線，代表相同時間內光走的距離。每條都平均排入五個波峰，比較哪一列的間隔較小。'] },
      ],
    },
  ],
};

export default lesson;
