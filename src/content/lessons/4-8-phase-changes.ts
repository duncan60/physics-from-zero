// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-8',
  title: '冰融化時，熱去哪了',
  steps: [
    {
      kind: 'choice', id: 'ice',
      prompt: '在一大氣壓下，一杯純冰和水混合得很均勻，溫度是 0°C。慢慢加熱，還有冰沒融完時，溫度計會怎麼變？',
      options: [
        { id: 'zero', label: '維持在 0°C' },
        { id: 'rise', label: '只要吸熱就會一直升溫', feedback: '加熱器的確在供應能量。再觀察杯子，除了溫度以外，冰塊的大小有沒有變？' },
        { id: 'fall', label: '冰一直融化，水會越來越冷', feedback: '剛開始冰和水都已經是 0°C。加熱時，杯裡是冰越來越多，還是液態水越來越多？' },
      ],
      answer: 'zero',
      explanation: '冰和水一起處在熔點時，吸收的能量用於把冰變成水。冰還沒融完，溫度可以一直停在 0°C。',
      guide: [
        { kind: 'concept', id: 'watch-ice', title: '還有一件事在改變', body: ['觀察杯裡的冰塊。溫度計的讀數沒變，冰塊卻越來越小，液態水越來越多。加熱器提供的能量用在哪裡了？'] },
      ],
    },
    {
      kind: 'concept', id: 'latent', title: '從固體變成液體',
      body: [
        '物質由固體變成液體叫熔化。熔化時需要能量來改變粒子的排列，這時不能只用升溫來算吸熱。',
        '在一大氣壓下，讓 1 公克 0°C 的冰變成 0°C 的水，約要吸收 334 J。反過來凝固時會放出同樣多的熱量。',
      ],
    },
    {
      kind: 'number', id: 'melt',
      prompt: '讓 2 公克 0°C 的冰恰好全部變成 0°C 的水。每公克熔化需要 334 J，共要吸收多少熱量？',
      answer: 668, unit: 'J',
      wrongAnswers: [
        { value: 0, feedback: '前後溫度相同，這點沒錯。比較一下前後的物態，冰變成水需不需要能量？' },
        { value: 334, feedback: '這是一公克冰熔化的份量。杯子裡一共有幾公克？' },
      ],
      explanation: '每公克要 334 J，兩公克就要 2 × 334 = 668 J。整段溫度都沒有升高。',
      guide: [
        { kind: 'number', id: 'per-gram', prompt: '假如先只融掉其中 1 公克，每公克需要 334 J，這一步吸收多少熱量？', answer: 334, unit: 'J', explanation: '第一公克吸收 334 J，還有同樣重的一份冰等著融化。' },
      ],
    },
    {
      kind: 'number', id: 'melt-and-warm',
      prompt: '先花 668 J 把冰全部融掉，再讓得到的 2 公克水從 0°C 升到 10°C。水每公克升高一度需要 4.2 J。兩段共吸收多少熱量？',
      answer: 752, unit: 'J',
      wrongAnswers: [
        { value: 84, feedback: '這是液態水升溫的部分。要先把冰變成水，還得加上哪一筆？' },
        { value: 668, feedback: '冰已經融完了。水從 0°C 升到 10°C，還要吸收多少熱量？' },
      ],
      explanation: '先熔化，吸收 668 J。再升溫，吸收 2 × 4.2 × 10 = 84 J。合起來是 668 + 84 = 752 J。',
      guide: [
        { kind: 'number', id: 'warm', prompt: '先只算第二段。2 公克水升溫 10°C，每公克升高一度需要 4.2 J，這一段要多少熱量？', answer: 84, unit: 'J', explanation: '只算升溫要 84 J。兩段先後發生，總吸熱要把兩筆合起來。' },
      ],
    },
    {
      kind: 'concept', id: 'gas', title: '衣服沒煮沸也會乾',
      body: [
        '液體變成氣體叫汽化，會吸熱。蒸發發生在液面，沒到沸點也能發生。沸騰時，液體內部也會冒出蒸氣泡。',
        '一大氣壓下，純水沸騰時約維持 100°C。反過來，水蒸氣變成液態水叫凝結，會放熱。',
      ],
    },
    {
      kind: 'choice', id: 'sweat',
      prompt: '運動後，汗水在皮膚上蒸發，身體會涼一些。哪個說法能解釋這件事？',
      options: [
        { id: 'cold', label: '汗水蒸發時把冷傳進身體', feedback: '想想 4-5，兩個地方有溫差時，傳遞的是哪一種能量？' },
        { id: 'absorb', label: '汗水蒸發會從皮膚吸熱' },
        { id: 'boil', label: '汗水必須先升到 100°C 才能變成氣體', feedback: '衣服放在房間裡也能晾乾。液面上的水需要先沸騰嗎？' },
      ],
      answer: 'absorb',
      explanation: '汗水蒸發需要能量，其中一部分來自皮膚。皮膚失去能量，就會感覺涼一些。',
    },
    {
      kind: 'match', id: 'changes',
      prompt: '根據物態變化，配對過程名稱和吸放熱方向。',
      wrongPairs: [
        { left: '冰變成水', right: '汽化、吸熱', feedback: '兩種變化都會吸熱。汽化後是氣體，冰變成水之後是哪一種狀態？' },
        { left: '水變成水蒸氣', right: '熔化、吸熱', feedback: '都是吸熱的過程。熔化從固體開始，水變成水蒸氣是從哪一種狀態開始？' },
      ],
      pairs: [
        { left: '冰變成水', right: '熔化、吸熱' },
        { left: '水結成冰', right: '凝固、放熱' },
        { left: '水變成水蒸氣', right: '汽化、吸熱' },
        { left: '水蒸氣結成水滴', right: '凝結、放熱' },
      ],
      explanation: '冰變水、水變水蒸氣都要吸熱。把這兩條路倒過來走，就會放熱。',
    },
  ],
};

export default lesson;
