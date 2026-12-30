// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-1',
  title: '原子、離子與同位素',
  steps: [
    {
      kind: 'choice',
      id: 'neutral',
      prompt: '一顆中性的鈉原子有 11 個質子、12 個中子。它的核外有幾個電子？',
      options: [
        { id: 'twelve', label: '12 個，跟中子一樣多', feedback: '12 是中子的個數。中子不帶電，要使原子保持中性，電子得抵消哪一種粒子的電荷？' },
        { id: 'eleven', label: '11 個' },
        { id: 'all', label: '23 個，等於核內粒子總數', feedback: '你把核內粒子全部加起來了。要算電量，質子和中子當中哪一種帶正電？' },
      ],
      answer: 'eleven',
      explanation: '質子和電子的電荷量大小相等、正負相反。11 個電子剛好抵消 11 個質子的正電。',
      guide: [
        {
          kind: 'concept',
          id: 'cancel',
          title: '一正配一負',
          body: ['把每個質子和一個電子配成一對。中子不帶電，可以先放到旁邊。'],
        },
      ],
    },
    {
      kind: 'concept',
      id: 'nucleus',
      title: '怎麼分辨元素？',
      body: ['原子中心的原子核含有質子，通常也有中子。核外有電子。原子序就是質子數，決定元素種類。', '質子數與中子數相加叫質量數。質子數相同、中子數不同的原子，互稱同位素。碳 14 的 14 就是質量數。'],
    },
    {
      kind: 'number',
      id: 'neutrons',
      prompt: '碳 14 有 6 個質子。原子核裡有幾個中子？',
      answer: 8,
      unit: '個',
      wrongAnswers: [
        { value: 14, feedback: '14 是質量數，已經包含質子和中子。想只留下中子，該先扣掉哪一部分？' },
      ],
      explanation: '質量數包含質子和中子，所以中子數是 14 − 6 = 8。',
      guide: [
        {
          kind: 'number',
          id: 'carbon',
          prompt: '碳 12 有 6 個質子和 6 個中子，兩者相加是多少？',
          answer: 12,
          explanation: '從總數反推中子數，就要扣掉質子數。',
        },
        { kind: 'concept', id: 'neutrons-idea', title: '把核子分成兩堆', body: ['畫一個框代表原子核，把質子先放進去。框裡要有質量數那麼多顆粒子，剩下的空位由誰補滿？'] },
      ],
    },
    {
      kind: 'choice',
      id: 'isotope',
      prompt: '某原子有 6 個質子、7 個中子。和碳 14 相比，它是什麼？',
      options: [
        { id: 'same', label: '碳的另一種同位素' },
        { id: 'different', label: '不同的元素，因為質量數變了', feedback: '質量數確實改變了。再比較兩顆原子核的質子數，決定元素身分的那個數也改變了嗎？' },
        { id: 'ion', label: '一定帶有一單位的負電荷', feedback: '你注意到兩個原子相差一個中子。中子不帶電，要算淨電量，還缺哪種帶電粒子的數量？' },
      ],
      answer: 'same',
      explanation: '質子數同為 6，都是碳。這顆原子的質量數是 13，所以是碳 13。',
    },
    {
      kind: 'concept',
      id: 'ion',
      title: '只改變電子數',
      body: ['原子失去或得到電子會帶電，叫離子。失去電子帶正電，得到電子帶負電。這時核內質子數沒有改變，元素種類也不變。'],
    },
    {
      kind: 'number',
      id: 'charge',
      prompt: '一個離子有 8 個質子、8 個中子和 10 個電子。以一顆質子的電量為 +1，淨電量是多少？',
      answer: -2,
      unit: '單位',
      wrongAnswers: [
        { value: 2, feedback: '你算對了相差的粒子數。多出來的是電子，淨電量該帶什麼符號？' },
        { value: 0, feedback: '質子和中子的數目一樣，但中子不帶電。把每個質子配一個電子，還剩下什麼？' },
      ],
      explanation: '8 份正電加 10 份負電，合計 −2。中子不影響電量。',
    },
  ],
};

export default lesson;
