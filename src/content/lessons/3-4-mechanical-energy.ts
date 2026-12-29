// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '3-4',
  title: '力學能守恆',
  steps: [
    {
      kind: 'concept',
      id: 'total',
      title: '球落下時，少掉的位能去哪了？',
      body: [
        '把球從高處放手。重力做正功，重力位能減少，動能增加。',
        '這裡把動能和重力位能加起來，叫做力學能。只有重力做功時，少了多少位能，就多出多少動能，兩者的總和不變。這叫力學能守恆。',
      ],
    },
    {
      kind: 'sim',
      id: 'drop',
      sim: 'energy-drop',
      prompt: '一顆 1 公斤的球從 5 公尺高處由靜止落下，不計空氣阻力，地面為零點，g 取 10 公尺/秒²。拉動滑桿，看看落到一半和剛碰地前，兩種能量各剩多少。',
    },
    {
      kind: 'number',
      id: 'halfway',
      prompt: '換一顆比較重的球，從靜止放手時有 80 J 重力位能。只有重力做功。當位能剩下 30 J，動能是多少？',
      answer: 50,
      unit: 'J',
      wrongAnswers: [
        { value: 30, feedback: '這是還留著的位能。從放手到現在，有多少位能已經轉成動能？' },
        { value: 80, feedback: '這是兩種能量的總和。球還沒落到底，哪一部分還不能算進動能？' },
      ],
      explanation: '起初靜止，動能是 0，力學能有 80 J。扣掉剩下的位能，動能就是 80 − 30 = 50 J。',
      guide: [
        { kind: 'number', id: 'start-total', prompt: '放手那一刻，動能 0 J、位能 80 J。兩項合起來是多少？', answer: 80, unit: 'J', explanation: '全程共有 80 J。把它分成兩份，其中一份是剩下的位能。' },
      ],
    },
    {
      kind: 'choice',
      id: 'top',
      prompt: '回到 1-4，把球從地面筆直往上丟，不計空氣阻力，以地面為零點。剛到最高點那一瞬間，球的力學能在哪裡？',
      options: [
        { id: 'gone', label: '球停了一下，力學能消失了', feedback: '速度是 0，動能也就為 0。球離地還有一段高度，還有哪一種能量？' },
        { id: 'potential', label: '全是重力位能' },
        { id: 'kinetic', label: '全是動能，因為重力還在', feedback: '重力確實還在，所以球會往下加速。可是算動能用的是速度還是加速度？' },
      ],
      answer: 'potential',
      explanation: '這一瞬間速率為 0，動能為 0。上升時動能全轉成重力位能，接下來落下時又會轉回動能。',
    },
    {
      kind: 'concept',
      id: 'heat',
      title: '落在軟墊上，為什麼沒有彈回原來的高度？',
      body: [
        '球和軟墊碰撞時會變形、發熱，也會發出聲音。一部分力學能轉成其他形式的能量。',
        '把球、地球、軟墊和周圍一起算，總能量仍然守恆。只看球的動能和重力位能，兩者的總和卻可能變小。',
      ],
    },
    {
      kind: 'number',
      id: 'bounce',
      prompt: '球由靜止落下，起初有 50 J 重力位能。碰撞時有 18 J 力學能轉成其他形式，其餘時間只有重力做功。筆直反彈到最高點時，重力位能是多少？',
      answer: 32,
      unit: 'J',
      wrongAnswers: [
        { value: 50, feedback: '來回在空中時力學能守恆。碰撞的那段時間，還有多少能量留在聲音和發熱裡？' },
        { value: 18, feedback: '這一部分已經轉走了。原本的力學能扣掉這部分，還剩多少？' },
      ],
      explanation: '碰撞後力學能剩 50 − 18 = 32 J。球直上直下，最高點動能為 0，剩下的 32 J 都是重力位能。',
      guide: [
        { kind: 'number', id: 'peak-speed', prompt: '球筆直往上彈，到最高點時速率為 0。那一刻動能是多少？', answer: 0, unit: 'J', explanation: '動能為 0，所以只要算出碰撞後還剩多少力學能，就知道最高點的位能。' },
      ],
    },
  ],
};

export default lesson;
