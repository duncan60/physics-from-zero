// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-5',
  title: '溫度與熱的傳遞',
  steps: [
    {
      kind: 'choice', id: 'spoons',
      prompt: '木湯匙和金屬湯匙在 20°C 的房間放了一整晚，都已經和室內達到熱平衡。用溫暖的手摸，金屬比較冰。哪一支原本溫度較低？',
      options: [
        { id: 'metal', label: '金屬，摸起來冰就是溫度低', feedback: '手確實比較快變涼。先想想，兩支湯匙都已經和同一間房間達到熱平衡，溫度計會怎麼讀？' },
        { id: 'equal', label: '兩支溫度一樣' },
        { id: 'wood', label: '木頭，因為木頭不容易吸熱', feedback: '木頭傳熱比較慢，這是速度的差別。已經等到熱平衡了，還會有溫差嗎？' },
      ],
      answer: 'equal',
      explanation: '兩支都是 20°C。金屬從手上帶走熱的速度較快，所以同樣的溫度摸起來比較冰。',
      guide: [
        { kind: 'concept', id: 'thermometer', title: '讓溫度計來判斷', body: ['兩個物體接觸夠久，沒有其他加熱或冷卻的影響，最後溫度相同，不再有淨熱量傳遞，就達到熱平衡。'] },
        { kind: 'number', id: 'metal-reading', prompt: '金屬湯匙和 20°C 的房間達到熱平衡，這時量金屬湯匙是幾度？', answer: 20, unit: '°C', explanation: '金屬湯匙和房間同溫。用相同的想法判斷木湯匙。' },
      ],
    },
    {
      kind: 'concept', id: 'temperature', title: '溫度和熱量有什麼不同？',
      body: [
        '溫度描述冷熱程度。兩物體接觸時，能量會因為溫差自發地從高溫處傳到低溫處。這樣傳遞的能量叫熱量，也用焦耳（J）計算。',
        '摸金屬時，手比湯匙熱。能量從手傳給湯匙，手就涼了。',
      ],
    },
    {
      kind: 'choice', id: 'flow',
      prompt: '把一小顆 70°C 的金屬球放進一大盆 25°C 的水裡。剛接觸時，兩者之間的熱往哪裡傳？',
      options: [
        { id: 'water', label: '從金屬球傳給水' },
        { id: 'ball', label: '從水傳給金屬球，因為水比較多', feedback: '水量會影響升溫多少。要判斷熱傳的方向，先比哪一邊的溫度高。' },
        { id: 'none', label: '金屬和水種類不同，無法傳熱', feedback: '用金屬湯匙攪拌熱湯時，湯匙也會慢慢變熱。這兩種物質可以交換能量嗎？' },
      ],
      answer: 'water',
      explanation: '70°C 比 25°C 高，熱由金屬球傳給水。即使水量很大，剛開始的傳熱方向仍由溫差決定。',
    },
    {
      kind: 'concept', id: 'paths', title: '煮湯時，熱走了三條路',
      body: [
        '金屬鍋柄沒有移動，熱卻能從鍋底沿著鍋柄傳到手邊，這叫傳導。',
        '熱湯上升、冷湯下沉，流動的液體把能量帶到各處，這叫對流。氣體也能對流。',
        '手放在爐火旁，隔一段距離也能感受到熱輻射。熱輻射靠電磁波傳遞，可以穿過真空。',
      ],
    },
    {
      kind: 'match', id: 'examples',
      prompt: '每個情境都指定了一段能量傳遞。把它和主要的傳熱方式配起來。',
      pairs: [
        { left: '熨斗底板貼著衣服', right: '傳導' },
        { left: '暖空氣上升帶走熱', right: '對流' },
        { left: '陽光穿越太空', right: '輻射' },
      ],
      explanation: '熨斗和布直接接觸，熱靠傳導進入布。暖空氣流動帶走熱是對流。太陽和地球之間大部分是真空，陽光仍能帶來能量。',
    },
    {
      kind: 'choice', id: 'flask',
      prompt: '保溫瓶兩層瓶壁之間抽成真空。只看穿過真空空隙的路徑，還有哪一種方式能把能量傳過去？',
      options: [
        { id: 'air', label: '空氣對流', feedback: '對流要靠氣體或液體流動。真空裡還有空氣可以上升嗎？' },
        { id: 'contact', label: '空氣分子互相碰撞傳導', feedback: '先找找兩層瓶壁中間有哪些粒子能碰撞。題目只問真空空隙。' },
        { id: 'radiation', label: '熱輻射' },
      ],
      answer: 'radiation',
      explanation: '熱輻射能穿過真空。保溫瓶常在夾層做反光表面，進一步減少熱輻射造成的能量交換。',
      guide: [
        { kind: 'concept', id: 'space', title: '從太空想起', body: ['第 4-3 課的鈴聲傳不過真空，但我們能接收到太陽帶來的能量。想想看，哪一種傳熱方式和陽光一樣？'] },
      ],
    },
  ],
};

export default lesson;
