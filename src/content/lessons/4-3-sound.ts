// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-3',
  title: '聲音、音調與響度',
  steps: [
    {
      kind: 'choice', id: 'bell',
      prompt: '一個吊起來的電鈴在透明罩內持續振動。假設罩內的空氣完全抽光，也沒有固體把振動傳到罩外。罩外的人還能聽見鈴聲嗎？',
      options: [
        { id: 'silent', label: '聽不見' },
        { id: 'loud', label: '更響，因為空氣不會擋住聲音', feedback: '空氣有時會阻礙物體運動。想想繩波靠繩子傳，鈴聲平常又靠什麼傳到耳朵？' },
        { id: 'same', label: '一樣響，電鈴還在振動', feedback: '發聲的東西確實還在振動。中間空無一物，誰能接著把振動傳出去？' },
      ],
      answer: 'silent',
      explanation: '聲波需要物質來傳遞。真空中沒有粒子能接力振動，所以即使看得到電鈴在動，也聽不到它。',
      guide: [
        { kind: 'concept', id: 'relay', title: '用一排人傳話', body: ['第一個人還在說話，但中間沒有任何人能把話傳到下一站。想想電鈴和耳朵之間少了什麼。'] },
      ],
    },
    {
      kind: 'concept', id: 'air', title: '空氣怎麼把聲音送到耳朵？',
      body: [
        '喇叭的振膜一推一拉，附近空氣輪流變密、變疏。這些變化一路傳到耳朵，帶動耳膜振動。',
        '空氣粒子沿著聲音傳播的方向來回振動，這叫縱波。水和固體也可以傳聲。',
      ],
    },
    {
      kind: 'choice', id: 'particle',
      prompt: '喇叭在你的左邊，聲波沿水平方向往右傳。只看聲波引起的振動，你面前的一小團空氣怎麼動？',
      options: [
        { id: 'up', label: '像繩子上的紅點，上下振動', feedback: '紅點是橫波的例子。喇叭振膜向右推時，正前方的空氣會往哪裡擠？' },
        { id: 'back-forth', label: '在原處附近左右振動' },
        { id: 'fly', label: '從喇叭一直飛到耳朵裡', feedback: '聲音一路往前傳。回想人浪，傳到最後一排的是觀眾本人嗎？' },
      ],
      answer: 'back-forth',
      explanation: '空氣中的是縱波。疏密變化向右傳，當地的空氣只在原處附近左右振動。',
    },
    {
      kind: 'concept', id: 'pitch', title: '聲音高，還是聲音大？',
      body: [
        '聽一個單純的音，頻率越高，音調越高。響度說的是聽起來有多大聲。',
        '同一頻率、相同聆聽條件下，到達耳朵的聲壓振幅越大，通常聽起來越響。看聲壓隨時間變化的圖，可以比較起伏的快慢和大小。',
      ],
    },
    {
      kind: 'sim', id: 'tones', sim: 'sound-waves',
      prompt: '選一個聲音和甲比較。每張圖都畫出 8 毫秒（0.008 秒）的變化。試著數一數起伏，再看高度。也可以開啟音效，按「試聽」聽一小段。',
    },
    {
      kind: 'choice', id: 'volume',
      prompt: '喇叭持續發出 500 Hz 的單音。你只把音量調大，頻率沒有改變。坐在原位，通常會聽到什麼變化？',
      options: [
        { id: 'higher', label: '音調變高，響度不變', feedback: '音調看每秒振動的次數。音量旋鈕有改變這個數字嗎？' },
        { id: 'both', label: '音調變高，響度也跟著變大', feedback: '變響這點對了。每秒還是振動 500 次，音調會跟著變嗎？' },
        { id: 'louder', label: '更響，音調不變' },
      ],
      answer: 'louder',
      explanation: '音量調大，聲壓振幅變大。每秒仍振動 500 次，所以音調一樣高。',
      guide: [
        { kind: 'number', id: 'cycles', prompt: '把音量調大後，頻率仍是 500 Hz。每秒振動幾次？', unit: '次', answer: 500, explanation: '前後都是每秒 500 次。想想振動的快慢決定的是哪個聽覺感受。' },
      ],
    },
    {
      kind: 'match', id: 'terms',
      prompt: '把這幾個現象和最直接相關的物理概念配起來。',
      pairs: [
        { left: '單音的高低', right: '頻率' },
        { left: '同頻聲音的強弱', right: '聲壓振幅' },
        { left: '空氣的疏密波', right: '縱波' },
        { left: '繩子上下抖，波往右', right: '橫波' },
      ],
      explanation: '看粒子怎麼振動，可以區分橫波和縱波。聽單音時，快慢和音調有關，振幅和響度有關。',
    },
  ],
};

export default lesson;
