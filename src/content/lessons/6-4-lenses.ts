// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-4',
  title: '凸透鏡與成像',
  steps: [
    {
      kind: 'concept',
      id: 'focus',
      title: '平行光穿過透鏡',
      body: ['空氣中的玻璃凸透鏡中央較厚，能讓靠近主軸、平行主軸的光會聚到焦點。透鏡中心到焦點的距離叫焦距。', '畫光路時，先畫一條平行主軸的光，通過透鏡後指向另一側焦點。再畫一條穿過薄透鏡中心的光，近似沿直線走。'],
    },
    {
      kind: 'sim',
      id: 'lens',
      sim: 'lens',
      prompt: '凸透鏡焦距是 10 公分。把物體從 30 公分移到 20、15、10、5 公分處。觀察兩條光線或它們的反向延長線在哪裡相交。',
    },
    {
      kind: 'choice',
      id: 'screen',
      prompt: '物體放在凸透鏡兩倍焦距處，透鏡另一側的屏幕剛好接到清晰的像。像有什麼特徵？',
      options: [
        { id: 'up', label: '正立而且放大', feedback: '看從物體頂端通過透鏡中心的光，到了另一側在主軸上方還是下方？' },
        { id: 'equal', label: '倒立、等大' },
        { id: 'none', label: '只有虛像，無法投影', feedback: '屏幕已經接到清晰的像，表示光線在那裡實際相交。' },
      ],
      answer: 'equal',
      explanation: '物體在兩倍焦距處，實像也在另一側兩倍焦距處，大小相同、上下顛倒。',
      guide: [
        {
          kind: 'concept',
          id: 'cross',
          title: '追蹤箭頭尖端',
          body: ['沿著穿過透鏡中心的斜線看。物體和像到透鏡距離相同時，主軸兩邊的三角形一樣大。'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'magnifier',
      title: '放大鏡要放多近？',
      body: ['物體在焦點外，光線相交成倒立實像。物體剛好在焦點，出射光平行，在有限距離接不到清晰的像。', '物體比焦點更靠近透鏡，出射光發散，反向延長後在物體同側相交，形成正立放大的虛像。'],
    },
    {
      kind: 'choice',
      id: 'stamp',
      prompt: '放大鏡的焦距是 10 公分。要讓虛像和郵票位在透鏡的同一側，像在有限距離處、正立且放大，郵票應該離透鏡多遠？',
      options: [
        { id: 'near', label: '5 公分' },
        { id: 'focus', label: '正好 10 公分', feedback: '物體剛好在焦點時，出射光平行。要形成有限距離的虛像，還要靠近或遠離？' },
        { id: 'far', label: '20 公分處', feedback: '兩倍焦距時，像是倒立的。' },
      ],
      answer: 'near',
      explanation: '5 公分小於焦距。光線穿過透鏡後發散，反向延長線在郵票這一側相交，形成正立放大的虛像。',
    },
    {
      kind: 'match',
      id: 'distance',
      prompt: '焦距 10 公分的凸透鏡，將物距和像的特徵配對。',
      pairs: [
        { left: '30 公分', right: '倒立縮小的實像' },
        { left: '15 公分', right: '倒立放大的實像' },
        { left: '5 公分', right: '正立放大的虛像' },
      ],
      explanation: '物體在兩倍焦距外，實像縮小。在一倍與兩倍焦距間，實像放大。進入焦距內就變成虛像。',
    },
  ],
};

export default lesson;
