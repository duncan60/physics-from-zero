// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '7-4',
  title: '放射性衰變',
  steps: [
    {
      kind: 'concept',
      id: 'unstable',
      title: '原子核也會改變',
      body: ['有些原子核不穩定，會自發改變並放出粒子或電磁波，稱為放射性衰變。', 'α 粒子是含兩個質子、兩個中子的氦原子核。放出一個 α 粒子，原來的核少了兩個質子和兩個中子。'],
    },
    {
      kind: 'number',
      id: 'alpha',
      prompt: '一個質量數 238 的原子核放出一個 α 粒子。剩下的核質量數是多少？',
      answer: 234,
      wrongAnswers: [
        { value: 236, feedback: '你扣掉了兩個質子。質量數還包含中子，跟著這顆 α 粒子離開的還有哪些粒子？' },
      ],
      explanation: 'α 粒子帶走 4 個核子，所以質量數變成 238 − 4 = 234。',
      guide: [
        {
          kind: 'number',
          id: 'nucleons',
          prompt: '兩個質子和兩個中子，合計幾個核子？',
          answer: 4,
          unit: '個',
          explanation: '質量數要扣掉全部離開的核子。',
        },
        { kind: 'concept', id: 'alpha-idea', title: '離開後還剩多少？', body: ['把原來的核子分成兩組，一組是剛才算出的 α 粒子，另一組留在原子核裡。兩組相加要回到原來的質量數。'] },
      ],
    },
    {
      kind: 'number',
      id: 'protons',
      prompt: '剛才那個原子核原有 92 個質子。放出一個 α 粒子後，原子序是多少？',
      answer: 90,
      wrongAnswers: [
        { value: 88, feedback: '4 是 α 粒子帶走的核子總數。原子序只算質子，這四個粒子中有幾個是質子？' },
      ],
      explanation: '只扣掉兩個質子，原子序變成 92 − 2 = 90，元素也改變了。',
    },
    {
      kind: 'concept',
      id: 'beta',
      title: '另外兩種常見的放射線',
      body: ['β 負衰變時，核內一個中子變成質子，同時放出一個電子和一個電子反微中子。質量數不變，原子序增加一。', '激發態的原子核也能放出高能光子，叫 γ 射線。單純放出 γ 射線時，質子數和中子數都不變。'],
    },
    {
      kind: 'choice',
      id: 'carbon',
      prompt: '碳 14 有 6 個質子和 8 個中子。經一次 β 負衰變後，新的核有多少質子和中子？',
      options: [
        { id: 'seven', label: '7 個質子、7 個中子' },
        { id: 'six', label: '仍是 6 個質子、8 個中子', feedback: 'β 負衰變確實保留核子總數。核內有一個中子改變身分，兩種粒子的數量會怎麼變？' },
        { id: 'five', label: '5 個質子、9 個中子', feedback: '你讓一種粒子少一個、另一種多一個，總數仍是 14。再確認一次，β 負衰變時是哪一種粒子變成哪一種？' },
      ],
      answer: 'seven',
      explanation: '一個中子變成質子，質子多一、中子少一，質量數仍是 14。',
      guide: [
        {
          kind: 'concept',
          id: 'tokens',
          title: '換一枚籌碼',
          body: ['用兩色籌碼代表質子與中子。取走一枚中子籌碼，換上一枚質子籌碼，總枚數沒有改變。'],
        },
      ],
    },
    {
      kind: 'match',
      id: 'rays',
      prompt: '將放射線和對應的粒子配對。',
      pairs: [
        { left: 'α 射線', right: '氦原子核' },
        { left: 'β 負射線', right: '高速電子' },
        { left: 'γ 射線', right: '高能光子' },
      ],
      explanation: 'α 粒子帶正電，β 負粒子帶負電，γ 光子不帶電。',
    },
  ],
};

export default lesson;
