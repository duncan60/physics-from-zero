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
        { id: 'virtual', label: '正立放大的虛像', feedback: '視網膜能像屏幕一樣接收光線，光有沒有在這裡實際會聚？' },
        { id: 'mirror', label: '平面鏡裡的等大虛像', feedback: '光進入眼球後，主要經歷折射還是鏡面反射？' },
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
        { id: 'pupil', label: '只要把瞳孔放大就會對焦', feedback: '進光量和會聚能力是兩件事。' },
        { id: 'strong', label: '水晶體變凸' },
        { id: 'weak', label: '讓水晶體更扁平', feedback: '近物的光更發散，需要更強還是更弱的會聚？' },
      ],
      answer: 'strong',
      explanation: '水晶體變凸，會聚能力增強，近物的像才能落在視網膜上。',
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
        { id: 'convex', label: '凸透鏡，讓光更早會聚', feedback: '焦點本來就太靠前，還要再往前嗎？' },
        { id: 'flat', label: '兩面平行的普通玻璃片', feedback: '平行光垂直通過平板玻璃後仍然平行。' },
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
