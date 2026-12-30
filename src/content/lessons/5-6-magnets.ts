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
        { id: 'split', label: '左段只有 N，右段只有 S', feedback: '想想磁鐵內部許多小磁區本來就各有兩極。' },
        { id: 'both', label: '各有 N 和 S' },
        { id: 'gone', label: '兩個斷面都不會有磁極', feedback: '把每一小段當成一根較短的磁鐵，兩端在哪裡？' },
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
        { id: 'toward', label: '朝向磁鐵的 N 極', feedback: '兩個同名磁極靠近時會互吸還是互斥？' },
        { id: 'side', label: '和磁鐵軸線垂直', feedback: '在磁極正前方，磁力線沿著軸線。' },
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
        { id: 'same', label: '仍然是原來的 N 極', feedback: '繞線方式沒變，但電流繞行方向改變了。' },
        { id: 'none', label: '兩端都失去磁性', feedback: '反向後還有電流，磁場仍存在。' },
        { id: 'south', label: '變成 S 極' },
      ],
      answer: 'south',
      explanation: '電流反向，線圈的磁場方向也反向。',
      guide: [
        {
          kind: 'concept',
          id: 'needle',
          title: '看指南針怎麼動',
          body: ['線圈產生的磁場反向時，放在左端的指南針會掉頭。這表示原來推出 N 極的一端現在會吸引它。'],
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
