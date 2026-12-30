// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '6-5',
  title: '眼睛與眼鏡',
  steps: [
    {
      kind: 'choice',
      id: 'retina',
      prompt: '眼睛裡的視網膜接收光線，像相機的感光元件。正常眼睛看清樹木時，視網膜上形成哪一種像？',
      options: [
        { id: 'real', label: '倒立的實像' },
        { id: 'virtual', label: '正立放大的虛像', feedback: '放大鏡能看到正立虛像。視網膜卻像一面接收光線的屏幕，光線要不要在這裡實際相交？' },
        { id: 'mirror', label: '平面鏡裡的等大虛像', feedback: '鏡子確實會形成虛像。看看光進入眼球的路徑，光穿過水晶體時主要發生反射還是折射？' },
      ],
      answer: 'real',
      explanation: '角膜與水晶體讓光在視網膜上會聚成倒立實像，大腦再處理視覺訊號。',
      guide: [
        {
          kind: 'concept',
          id: 'camera',
          title: '把視網膜想成屏幕',
          body: ['能在屏幕上接到清晰的像，表示光線真的在那裡相交。想想上一課把物體放在焦點外的情形。'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'adjust',
      title: '從遠山看到書本',
      body: ['看近物時，進入眼睛的光比較發散。正常眼睛的水晶體會變得比較凸，會聚能力增強，讓像仍然落在視網膜上。', '瞳孔的大小主要調節進光量。改變水晶體的形狀則能調整焦距。'],
    },
    {
      kind: 'choice',
      id: 'near',
      prompt: '從看遠山改成看手中的字，正常眼睛如何調節？',
      options: [
        { id: 'pupil', label: '只要把瞳孔放大就會對焦', feedback: '瞳孔確實會改變大小，不過它主要控制進來多少光。要讓近處的字清楚，光得剛好會聚在視網膜上。眼睛的哪個部分能改變會聚能力？' },
        { id: 'strong', label: '水晶體變凸' },
        { id: 'weak', label: '讓水晶體更扁平', feedback: '你找對了調節的部位。近物的光更發散，水晶體變扁會讓會聚能力變弱，焦點會更靠近視網膜嗎？' },
      ],
      answer: 'strong',
      explanation: '水晶體變凸，會聚能力增強，近物的像才能落在視網膜上。',
      guide: [
        { kind: 'concept', id: 'brightness', title: '先區分亮度和清晰度', body: ['想像相機拍出一張明亮卻模糊的照片。再開一盞燈，能把落在感光元件後方的焦點移回來嗎？'] },
        { kind: 'concept', id: 'focus', title: '把焦點拉回視網膜', body: ['近物射來的光比遠物更發散。眼球長度沒變，要在同一段距離內把光聚成一點，會聚能力要怎麼調整？'] },
      ],
    },
    {
      kind: 'concept',
      id: 'glasses',
      title: '焦點在視網膜前還是後？',
      body: ['近視眼放鬆看遠方時，光太早會聚，在視網膜前成像。凹透鏡中央較薄，先讓光發散一些，能把焦點往後移。', '遠視眼放鬆看遠方時，焦點落在視網膜後方。凸透鏡先幫忙會聚，讓焦點往前移。'],
    },
    {
      kind: 'choice',
      id: 'correct',
      prompt: '某人放鬆看遠方時，光在視網膜前方就會聚了。適合用哪種鏡片矯正？',
      options: [
        { id: 'convex', label: '凸透鏡，讓光更早會聚', feedback: '凸透鏡確實會讓光更早會聚。原本焦點就在視網膜前方，現在需要把它往前還是往後移？' },
        { id: 'flat', label: '兩面平行的普通玻璃片', feedback: '玻璃可以讓光折射。可是平行光垂直通過兩面平行的玻璃後仍然平行，能把焦點往後移嗎？' },
        { id: 'concave', label: '凹透鏡' },
      ],
      answer: 'concave',
      explanation: '凹透鏡使入眼的光先發散一些，補償近視眼太早會聚的情形。',
      guide: [
        {
          kind: 'concept',
          id: 'delay',
          title: '讓交點退後',
          body: ['先把兩條即將相交的光線稍微分開，讓它們多走一段才相交。哪種透鏡能讓光發散？'],
        },
      ],
    },
    {
      kind: 'match',
      id: 'tools',
      prompt: '把光學裝置和它的主要作用配起來。',
      wrongPairs: [
        { left: '近視眼鏡', right: '使平行光會聚', feedback: '近視眼看遠時，光線在視網膜前就聚在一起了。要把焦點往後移，應讓光線更早還是更晚會聚？' },
      ],
      pairs: [
        { left: '相機光圈', right: '調整進光量' },
        { left: '近視眼鏡', right: '使平行光發散' },
        { left: '遠視眼鏡', right: '使平行光會聚' },
      ],
      explanation: '光圈控制通光面積，眼鏡則改變光束的會聚或發散程度。',
    },
  ],
};

export default lesson;
