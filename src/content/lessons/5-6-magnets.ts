// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '5-6',
  title: '磁場與電磁鐵',
  steps: [
    {
      kind: 'choice',
      id: 'break',
      prompt: '條形磁鐵的左端是 N 極，右端是 S 極。從中間折成兩段，兩段仍保持磁性。每段各有哪些磁極？',
      options: [
        { id: 'split', label: '左段只有 N，右段只有 S', feedback: '原本的兩端確實保留各自的磁極。把每一截當作短磁鐵，新斷面應該是哪一極？' },
        { id: 'both', label: '各有 N 和 S' },
        { id: 'gone', label: '兩個斷面都不會有磁極', feedback: '斷面原本藏在磁鐵裡。分開後，每一段都變成獨立的小磁鐵，兩端會有什麼特性？' },
      ],
      answer: 'both',
      explanation: '切開的兩段各自都有兩極，兩個新斷面的磁極相反。',
      guide: [
        {
          kind: 'concept',
          id: 'mini',
          title: '把小磁鐵排成一列',
          body: ['想像數個方向相同的小磁鐵首尾相接。從中間分開，看看留下的每一列兩端。'],
        },
        { kind: 'concept', id: 'break-idea', title: '把兩段接回去', body: ['試著把兩截磁鐵沿著原來的方向接回去。斷面彼此吸引，外面兩端的磁極沒換。斷面該怎麼標記？'] },
      ],
    },
    {
      kind: 'concept',
      id: 'field',
      diagram: 'field',
      title: '指南針指出磁場的方向',
      body: ['同名磁極相斥，異名磁極相吸。磁鐵周圍有磁場，小磁針靜止時 N 極所指的方向就是當地磁場方向。', '條形磁鐵外部的磁力線從 N 極指向 S 極，越密的地方表示磁場越強。'],
    },
    {
      kind: 'choice',
      id: 'compass',
      prompt: '在條形磁鐵 N 極正前方的軸線上放一枚小磁針。忽略其他磁場，小磁針的 N 極會朝哪裡？',
      options: [
        { id: 'away', label: '背離磁鐵' },
        { id: 'toward', label: '朝向磁鐵的 N 極', feedback: '你找對了靠近磁針的磁極。磁針的 N 極和磁鐵的 N 極相遇，會互相靠近還是推開？' },
        { id: 'side', label: '和磁鐵軸線垂直', feedback: '磁力線在磁鐵旁邊會彎曲。沿著磁鐵的長軸往外看，正前方的磁力線朝哪裡？' },
      ],
      answer: 'away',
      explanation: '磁場從 N 極向外，小磁針的 N 極也指向外。',
    },
    {
      kind: 'concept',
      id: 'coil',
      title: '通電也能產生磁場',
      body: ['電流會在導線周圍產生磁場。把導線繞成線圈，穿入軟鐵芯，通電時就成為電磁鐵。', '固定線圈和鐵芯，在鐵芯尚未飽和時，電流越大通常磁場越強。只把電流反向，磁極會對調。'],
    },
    {
      kind: 'choice',
      id: 'reverse',
      prompt: '線圈接直流電源，左端是 N 極。將電流方向反過來，大小保持相同，左端變成什麼？',
      options: [
        { id: 'same', label: '仍然是原來的 N 極', feedback: '線圈的繞法沒變，電流繞行的方向卻反過來了。磁場方向會跟著怎麼變？' },
        { id: 'none', label: '兩端都失去磁性', feedback: '切斷電流才會失去線圈產生的磁場。電流反向後大小沒變，線圈裡還有電流嗎？' },
        { id: 'south', label: '變成 S 極' },
      ],
      answer: 'south',
      explanation: '電流反向，線圈的磁場方向也反向。',
      guide: [
        {
          kind: 'concept',
          id: 'needle',
          title: '看指南針怎麼動',
          body: ['在電磁鐵左端放一枚指南針。反接電源後，指南針掉頭了。想想它的 N 極原先是被推開還是被吸引，現在又如何？'],
        },
      ],
    },
    {
      kind: 'match',
      id: 'sort',
      prompt: '把對同一電磁鐵的操作和主要效果配起來。忽略殘磁，鐵芯尚未飽和。',
      pairs: [
        { left: '電流加大', right: '磁場增強' },
        { left: '電流反向且大小相同', right: '兩極對調' },
        { left: '切斷電流', right: '線圈產生的磁場消失' },
      ],
      explanation: '改變電流的大小和方向，可以分別控制電磁鐵的強弱和磁極。',
    },
  ],
};

export default lesson;
