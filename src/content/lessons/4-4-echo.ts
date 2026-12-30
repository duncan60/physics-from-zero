// 課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
import type { Lesson } from '../../lib/types';

const lesson: Lesson = {
  id: '4-4',
  title: '聲速與回聲',
  steps: [
    {
      kind: 'choice', id: 'thunder',
      prompt: '遠處閃電和雷聲幾乎同時產生。你先看到閃光，隔了幾秒才聽到雷聲。為什麼？',
      options: [
        { id: 'build', label: '雷聲要先累積到夠大聲才能出發', feedback: '響度和振幅有關。即使聲音一開始就很響，傳到你這裡需不需要時間？' },
        { id: 'light', label: '光在空氣中傳得快得多' },
        { id: 'pitch', label: '雷聲音調低，所以比高音晚到好幾秒', feedback: '在同樣的空氣中，一般可聽到的高音和低音速度幾乎相同。這次是在比較哪兩種訊號？' },
      ],
      answer: 'light',
      explanation: '這段距離上，光到達的時間短到可以忽略。等的那幾秒大致就是聲音走到你這裡的時間。',
    },
    {
      kind: 'number', id: 'storm',
      prompt: '看見閃光後過了 3 秒才聽見雷聲。忽略光走的時間，空氣中的聲速取每秒 340 公尺。估計發出雷聲的地方離你多遠？',
      unit: '公尺', answer: 1020,
      wrongAnswers: [
        { value: 340, feedback: '這是雷聲一秒走的距離。你一共等了幾秒？' },
        { value: 510, feedback: '你可能把路程折半了。這次的雷聲是直接傳來的，途中有折返嗎？' },
      ],
      explanation: '回想 1-2，距離 = 速率 × 時間。聲音從遠處一路傳來，340 × 3 = 1020 公尺。',
      guide: [
        { kind: 'number', id: 'first-two', prompt: '聲音每秒走 340 公尺，先算前兩秒走了多遠。', answer: 680, unit: '公尺', explanation: '兩秒走了 680 公尺，再加上最後一秒的距離。' },
      ],
    },
    {
      kind: 'concept', id: 'round-trip', title: '換成對著山壁拍手',
      body: [
        '聲波碰到山壁，一部分會反射回來。原來的聲音和反射回來的聲音相隔夠久，就聽得到回聲。',
        '從拍手到聽見回聲，聲音已經走了去、回兩段。人和山壁都不動，聲音原路返回，單程距離就是總路程的一半。',
      ],
    },
    {
      kind: 'formula', id: 'cliff',
      prompt: '你站著不動，拍手後 4 秒聽見固定山壁傳回的回聲。聲速取每秒 340 公尺。山壁離你幾公尺？',
      tiles: ['4', '×', '2', '+', '340', '÷', '−'],
      accepted: [['340', '×', '4', '÷', '2'], ['340', '÷', '2', '×', '4'], ['4', '÷', '2', '×', '340']],
      wrongForms: [
        { tokens: ['340', '÷', '4'], feedback: '每秒走 340 公尺。經過 4 秒，總路程應該比 1 秒的路程長還是短？別忘了回聲還走了回程。' },
        { tokens: ['340', '×', '4'], feedback: '這能算出聲音走的全程。畫兩支箭頭，一支往山壁，一支回來。題目問幾支箭頭的長度？' },
      ],
      answer: 680, unit: '公尺',
      wrongAnswers: [{ value: 1360, feedback: '你算到了來回的總路程。看看算式，最後還有哪一步？' }],
      explanation: '聲音來回走了 340 × 4 = 1360 公尺。山壁離你 1360 ÷ 2 = 680 公尺。',
      guide: [
        { kind: 'number', id: 'outbound', prompt: '來回共花 4 秒，往返聲速相同、路程一樣長。去程花了幾秒？', unit: '秒', answer: 2, explanation: '去程只花一半時間。把聲速乘上單程時間，也能找到山壁的距離。' },
      ],
    },
    {
      kind: 'number', id: 'sonar',
      prompt: '船底的聲納往正下方發出聲波，0.4 秒後收到海底反射的訊號。船和海底不動，水中聲速取每秒 1500 公尺。聲納離海底幾公尺？',
      answer: 300, unit: '公尺',
      wrongAnswers: [
        { value: 600, feedback: '你用對了水中的聲速。0.4 秒裡，聲音走到海底以後，還走了哪一段？' },
        { value: 68, feedback: '你有把來回時間分成兩半。聲波這次通過的是水還是空氣？' },
      ],
      explanation: '去程花 0.4 ÷ 2 = 0.2 秒，聲納離海底 1500 × 0.2 = 300 公尺。聲速跟傳聲的物質和當時的條件有關。',
    },
    {
      kind: 'choice', id: 'same-air',
      prompt: '山壁和你都沒動，空氣條件也沒變。換成更高音的短聲，回聲仍然聽得清楚。等待時間會怎樣？',
      options: [
        { id: 'same', label: '幾乎一樣' },
        { id: 'sooner', label: '變短，高音每秒振動更多次', feedback: '頻率增加了。回想 4-2，如果波速沒變，波長會怎麼調整？' },
        { id: 'later', label: '變長，高音要多振動幾次才到', feedback: '振動快慢和傳播快慢是兩件事。來回的距離和空氣中的聲速有變嗎？' },
      ],
      answer: 'same',
      explanation: '一般可聽見的聲音在相同空氣中的聲速幾乎一樣。頻率變高，波長變短，傳完相同路程的時間幾乎不變。',
    },
  ],
};

export default lesson;
