// 2-5 落下的東西。課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
// 內容來源：家教紀錄「2-5 落下的東西」。1 公斤和 10 公斤的鐵球同時放開會一起落地：a = 合力 ÷ m =（m × g）÷ m = g；
// 從靜止落下，每秒往下的速度多 10，第 1 秒落下 5 公尺、2 秒一共 20 公尺、第 2 秒內 15 公尺。
// 保留的真實錯誤回答：第 1 秒的平均速度答「10」（把最後那一刻的速度當成平均），做成 first-second-average 的回饋和引導；
// 卡在（m × g）÷ m 時說「不是知道，有什麼提示嗎」，做成 what-is-left 的引導（先用數字）；
// 被問為什麼大的力沒有讓它掉得比較快時只答「了解了」，做成 times-table 的填空（重力、質量、加速度各變幾倍）。
// 照紀錄修正：加速度用 a = 合力 ÷ m（只受重力，合力就是 W）；「不管幾公斤都是 g」一律保留不考慮空氣阻力；
// 平均速度 =（一開始 + 最後）÷ 2 只在加速度不變時成立；這一課把往下當成正的（1-4 往上丟的球是往上為正、加速度 −10）。
// g 約 9.8，這裡取 10 公尺/秒²。
import type { Lesson } from '../../lib/types';

// two-second-distance 有標示的磚塊：算式裡寫成「數值|標示」。兩塊 2 一塊是取平均的 ÷ 2、一塊是時間 2 秒，照用途判斷。
const START = '0|一開始速度';
const HALF = '2|取平均';
const TIME = '2|時間';
const FIRST = '5|第 1 秒落下';
const END = '20|最後速度';

// 拼算式：兩塊 2 用途對調（時間拿去除、取平均的 2 拿去乘），數字碰巧一樣。各種順序共用。
const SWAPPED_TWOS =
  '算出來的數字碰巧一樣，因為兩塊都是 2。不過它們的用途不一樣：你拼的算式裡，除數用的是「時間」，而「取平均」的 2 卻放在分子。距離 = 平均速度 × 時間：哪一塊 2 該用來取平均？';

// 拼算式：一開始的速度是 0，(20 − 0) 和 (0 + 20) 碰巧一樣。各種順序共用，所以不提順序。
const SUBTRACTED_ZERO =
  '一開始的速度是 0，減掉 0 不會改變數字，所以這題算出來碰巧一樣。平均速度要找一開始和最後兩個速度的正中間，括號裡該用哪個符號？';

// 拼算式：把第 1 秒的 5 公尺乘 2，是假設每一秒落下一樣多。兩塊 2 都可能被拿來乘，回饋不提是哪一塊。
const SAME_EVERY_SECOND =
  '5 公尺是第 1 秒落下的距離，你記得很清楚。不過 5 × 2 是假設每一秒都落下一樣多。球越落越快，第 2 秒落下的會比 5 公尺多還是少？這題用平均速度 × 時間來算。';

// 拼算式：最後的速度乘上時間（和上課時把最後的速度當成平均同一個錯）。兩塊 2 都可能被拿來乘。
const END_TIMES_TWO =
  '20 × 2 是假設球整整 2 秒都保持 20 公尺/秒。不過 20 是 2 秒最後那一刻的速度：球從 0 慢慢加速，這 2 秒內大部分時間都比 20 慢。要先找這 2 秒的平均速度。';

// 拼算式：省略「0 +」的寫法也算對（一開始的速度是 0），算式被接受時顯示一則中性的提醒。各種順序共用。
const DROPPED_ZERO =
  '這樣寫也對。正式寫法是 (0 + 20) ÷ 2 × 2：括號裡是一開始的速度加上最後的速度。球從靜止放開，一開始的速度是 0，才可以省略「0 +」。';

// 拼算式：用的磚塊都對，但少了括號，× 和 ÷ 先算，只有一個速度被取平均（和 1-5 的 ADD_FIRST 同一個錯）。
// 先算平均速度、先乘時間的順序都可能少了括號，0 和 20 誰在前面也都可能，所以不提順序，也不說是哪一個速度。
const ADD_FIRST =
  '數字和符號都選對了。不過沒有括號時，× 和 ÷ 會比 + 先算，所以只有一個速度被取平均。要先把兩個速度合起來：想先算的那一段，要用括號包起來。';

const falling: Lesson = {
  id: '2-5',
  title: '落下的東西',
  steps: [
    {
      kind: 'choice',
      id: 'same-time',
      prompt: '從同樣的高度，同時放開一顆 1 公斤和一顆 10 公斤的鐵球（不考慮空氣阻力）。哪一顆先落地？',
      options: [
        {
          id: 'light',
          label: '1 公斤的先落地',
          feedback: '1 公斤的球質量小、比較容易加速，這點你想得沒錯。不過 10 公斤的球被地球往下拉的力也比較大。「比較容易加速」和「被拉得比較用力」，兩件事放在一起看，會怎樣？',
        },
        {
          id: 'heavy',
          label: '10 公斤的先落地',
          feedback: '10 公斤的球被地球拉得比較用力，這點你說對了。不過它的質量也比較大，比較難加速，就像 2-1 裝滿的購物車。力比較大、又比較難加速，加速度一定比較大嗎？',
        },
        { id: 'together', label: '兩顆一起落地' },
      ],
      answer: 'together',
      explanation: '兩顆一起落地。重的球被地球拉得比較用力，但質量也比較大、比較難加速，兩件事剛好抵消。這是伽利略提出的：不考慮空氣阻力時，輕的和重的東西落得一樣快（有空氣時，形狀一樣的球，重的通常會先落地）。接下來用數字看看為什麼。',
    },
    {
      kind: 'table',
      id: 'two-balls-table',
      // 「往下當成正的」在這裡先提一句：1-4 往上丟的球加速度是 −10，這裡填的是 +10，後面的觀念卡再完整說明。
      prompt: '用數字看看。球受到的重力 W = m × g（就是 2-4 的重量），g 約 9.8，這裡取 10。不考慮空氣阻力，球只受重力，合力就是 W，所以加速度 a = 合力 ÷ m = W ÷ m（這一課把往下當成正的）。1 公斤那一行已經填好，請填 10 公斤那一行。',
      columns: ['重力 W（N）', '加速度 a（公尺/秒²）'],
      rows: [
        { label: '1 公斤的球', cells: ['10', '10'] },
        { label: '10 公斤的球', cells: [{ answer: 100 }, { answer: 10 }] },
      ],
      explanation: '10 公斤的球：W = 10 × 10 = 100 N，a = 100 ÷ 10 = 10 公尺/秒²。重力確實是 10 倍，但加速度和 1 公斤的球一樣都是 10，速度每秒變一樣多，所以一起落地。',
      // 通用的表格提示問「每一格之間變化的量一樣嗎」，這張表是用兩條公式算的，改用自己的提示（不寫數字，10 是空格的答案）。
      retryHint: '這一行是比較重的球：先用 W = m × g 算重力，再用 a = W ÷ m 算加速度。',
      guide: [
        {
          kind: 'number',
          id: 'two-balls-weight',
          prompt: '先算 10 公斤的球受到的重力：W = m × g = 10 × 10，是幾 N？',
          answer: 100,
          unit: 'N',
          wrongAnswers: [
            { value: 20, feedback: '10 和 10 都用上了。不過 W = m × g 是相乘，不是相加：10 個 10 是多少？' },
            { value: 10, feedback: '10 N 是 1 公斤的球受到的重力。這題是 10 公斤的球，m 要放 10。' },
          ],
          explanation: 'W = 10 × 10 = 100 N，是 1 公斤的球的 10 倍。',
        },
        {
          kind: 'number',
          id: 'two-balls-accel',
          prompt: '再算加速度：a = W ÷ m = 100 ÷ 10，是幾公尺/秒²？',
          answer: 10,
          unit: '公尺/秒²',
          wrongAnswers: [
            { value: 100, feedback: '100 N 是重力 W，這是力，還不是加速度。a = W ÷ m：還要除以質量。' },
            { value: 1000, feedback: '100 和 10 都用上了。不過 a = W ÷ m 是相除，不是相乘：100 裡面有幾個 10？' },
          ],
          explanation: '100 ÷ 10 = 10 公尺/秒²，和 1 公斤的球一樣。回到表格，把兩個數字填進 10 公斤那一行。',
        },
      ],
    },
    {
      kind: 'table',
      id: 'times-table',
      prompt: '比一比上一題的兩顆球：從 1 公斤換成 10 公斤，重力變 ___ 倍，質量也變 ___ 倍，所以加速度變 ___ 倍。把三個空格填進最右邊那一欄。',
      // 量放在列、球放在欄，360px 寬也不用左右捲動表格。單位和上一題一樣（N、公斤、公尺/秒²），
      // 這裡只比倍數，列名不寫單位，免得「公尺/秒²」在窄的列名裡斷成好幾行。
      columns: ['1 公斤的球', '10 公斤的球', '變成幾倍'],
      rows: [
        { label: '重力 W', cells: ['10', '100', { answer: 10 }] },
        { label: '質量 m', cells: ['1', '10', { answer: 10 }] },
        { label: '加速度 a', cells: ['10', '10', { answer: 1 }] },
      ],
      explanation: '重力變 10 倍，質量也變 10 倍，所以加速度變 1 倍，也就是沒有改變。被拉得比較用力，但也比較難加速，兩邊剛好抵消。',
      // 通用的表格提示問「每一格之間變化的量一樣嗎」，這張表不是依序變化的，改用自己的提示（不寫數字，免得說出答案）。
      retryHint: '變成幾倍：每一列都拿重的那顆球那一格，除以輕的那顆球那一格。',
      guide: [
        {
          kind: 'concept',
          id: 'times-table-how',
          title: '幾倍怎麼看',
          body: ['拿 10 公斤那一格，除以 1 公斤那一格，就是變成幾倍。', '例如重力：100 ÷ 10 = 10，變 10 倍。'],
        },
        {
          kind: 'number',
          id: 'times-table-accel',
          prompt: '加速度：10 公斤的球是 10，1 公斤的球也是 10。10 ÷ 10 是多少？',
          answer: 1,
          unit: '倍',
          wrongAnswers: [
            { value: 0, feedback: '加速度沒有改變，這你看對了。不過「變 0 倍」是變成 0。10 要乘上多少，才會還是 10？' },
            { value: 10, feedback: '10 是加速度本身。這題問的是：10 公斤的球的加速度，是 1 公斤的球的幾倍？' },
          ],
          explanation: '10 ÷ 10 = 1：加速度變 1 倍，也就是沒有改變。回到表格，三格都用同樣的方法填。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'what-is-left',
      prompt: '換成任何質量都一樣：a = 合力 ÷ m = W ÷ m =（m × g）÷ m。m 先乘上去，又除回來，a 剩下什麼？',
      options: [
        {
          id: 'weight',
          label: 'm × g',
          feedback: 'm × g 是重力 W，這你記對了。不過後面還有 ÷ m。用數字想：（7 × 10）÷ 7 還會是 70 嗎？',
        },
        {
          id: 'mass',
          label: 'm',
          feedback: '你注意到 m 出現了兩次，很好。不過一次是乘上去、一次是除回來。用數字想：7 公斤的球，（7 × 10）÷ 7 剩下的是 7 嗎？',
        },
        { id: 'g', label: 'g' },
        {
          id: 'one',
          label: '1',
          feedback: 'm ÷ m 是 1，這步看對了。不過括號裡除了 m，還乘了 g。用數字想：（7 × 10）÷ 7 剩下的是 1 嗎？',
        },
      ],
      answer: 'g',
      explanation: 'a =（m × g）÷ m = g：m 先乘再除回來，剩下 g。所以不考慮空氣阻力時，不管幾公斤，落下的加速度都是 g，這裡取 10 公尺/秒²。',
      guide: [
        {
          kind: 'concept',
          id: 'what-is-left-numbers',
          title: '先用數字試試',
          body: [
            '（10 × 10）÷ 10 = 100 ÷ 10 = 10，就是表格裡 10 公斤的球。',
            '再一個：（7 × 10）÷ 7 = 70 ÷ 7 = 10。',
            '先乘一個數，再除以同一個數，會回到原來的數。',
          ],
        },
        {
          kind: 'number',
          id: 'what-is-left-try',
          prompt: '換你：（3 × 10）÷ 3 是多少？',
          answer: 10,
          wrongAnswers: [
            { value: 30, feedback: '3 × 10 = 30，這步對了。不過算式後面還有 ÷ 3。' },
            { value: 1, feedback: '3 ÷ 3 是 1，這步看對了。不過括號裡還乘了 10：先算 3 × 10，再 ÷ 3。' },
          ],
          explanation: '（3 × 10）÷ 3 = 30 ÷ 3 = 10：先乘 3 再除以 3，回到原來的 10。回到原題想想：（m × g）÷ m，m 先乘再除回來，剩下哪一個？',
        },
      ],
    },
    {
      kind: 'concept',
      id: 'falling-speed',
      title: '落下的加速度',
      body: [
        '不考慮空氣阻力時，不管幾公斤，落下的加速度都是 g。有空氣時就不一樣：羽毛比鐵球慢很多。',
        '這裡把往下當成正的，所以加速度是 +10 公尺/秒²。1-4 往上丟的球是把往上當正，加速度是 −10；重力都是往下拉。',
        '從靜止落下，每過 1 秒，往下的速度多 10 公尺/秒：0、10、20。',
      ],
    },
    {
      kind: 'number',
      id: 'first-second-average',
      prompt: '球從靜止落下，不考慮空氣阻力，加速度一直是 10 公尺/秒²，沒有改變。第 1 秒內，一開始是 0 公尺/秒，最後是 10 公尺/秒。這 1 秒的平均速度是多少？',
      answer: 5,
      unit: '公尺/秒',
      wrongAnswers: [
        {
          // 上課時真的答了 10：把 1 秒最後那一刻的速度當成平均速度。
          value: 10,
          feedback: '你找到了最後的速度，這沒錯。不過 10 公尺/秒是 1 秒「最後那一刻」的速度。球從 0 慢慢加速，這 1 秒內大部分時間都比 10 慢，平均還會是 10 嗎？',
        },
        {
          value: 0,
          feedback: '0 是剛放手那一刻的速度，這沒錯。不過之後球一直在加速，這 1 秒內大部分時間都比 0 快。平均速度要把一開始和最後都算進去。',
        },
      ],
      explanation: '從靜止落下、不考慮空氣阻力時，加速度不變，所以平均速度 =（一開始 + 最後）÷ 2 =（0 + 10）÷ 2 = 5 公尺/秒。第 1 秒落下的距離 = 平均速度 × 時間 = 5 × 1 = 5 公尺。',
      guide: [
        {
          kind: 'concept',
          id: 'first-second-average-last',
          title: '10 是哪一刻的速度？',
          body: [
            '10 公尺/秒是 1 秒最後那一刻的速度。',
            '球從 0 慢慢加速，這 1 秒內大部分時間都比 10 慢，所以平均一定比 10 小。',
            '平均速度 = 走了多遠 ÷ 花多久。加速度不變時，它剛好等於（一開始 + 最後）÷ 2。',
          ],
        },
        {
          kind: 'number',
          id: 'first-second-average-plug',
          prompt: '代入看看：（0 + 10）÷ 2 是多少？',
          answer: 5,
          unit: '公尺/秒',
          wrongAnswers: [{ value: 10, feedback: '0 + 10 = 10，這步對了。不過算式後面還有 ÷ 2。' }],
          explanation: '（0 + 10）÷ 2 = 5 公尺/秒，比最後的 10 小、比一開始的 0 大，剛好在正中間。',
        },
      ],
    },
    {
      kind: 'formula',
      id: 'two-second-distance',
      prompt: '第 1 秒落下了 5 公尺。從放手到 2 秒，往下的速度從 0 增加到 20 公尺/秒，加速度不變。這 2 秒一共落下幾公尺？',
      tiles: ['0', '2', '2', '5', '20', '+', '−', '×', '÷', '(', ')'],
      // 兩塊 2 一塊是取平均、一塊是時間，要標示；5 是第 1 秒落下的距離（陷阱：5 × 2 是假設每一秒落下一樣多）。
      tileLabels: ['一開始速度', '取平均', '時間', '第 1 秒落下', '最後速度', undefined, undefined, undefined, undefined, undefined, undefined],
      // 速度和、時間與取平均的 2 有三種乘除順序。保留完整式為第一個解答，省略 0 時另給提醒。
      accepted: [
        ['(', START, '+', END, ')', '÷', HALF, '×', TIME],
        [TIME, '×', '(', START, '+', END, ')', '÷', HALF],
        [TIME, '÷', HALF, '×', '(', START, '+', END, ')'],
        [END, '÷', HALF, '×', TIME],
        [TIME, '÷', HALF, '×', END],
        [TIME, '×', END, '÷', HALF],
      ],
      acceptedNotes: [
        { tokens: [END, '÷', HALF, '×', TIME], note: DROPPED_ZERO },
        { tokens: [TIME, '×', END, '÷', HALF], note: DROPPED_ZERO },
        { tokens: [TIME, '÷', HALF, '×', END], note: DROPPED_ZERO },
      ],
      wrongForms: [
        { tokens: ['(', START, '+', END, ')', '÷', TIME, '×', HALF], feedback: SWAPPED_TWOS },
        { tokens: [HALF, '×', '(', START, '+', END, ')', '÷', TIME], feedback: SWAPPED_TWOS },
        { tokens: [END, '÷', TIME, '×', HALF], feedback: SWAPPED_TWOS },
        { tokens: [HALF, '×', END, '÷', TIME], feedback: SWAPPED_TWOS },
        { tokens: [HALF, '÷', TIME, '×', '(', START, '+', END, ')'], feedback: SWAPPED_TWOS },
        { tokens: [HALF, '÷', TIME, '×', END], feedback: SWAPPED_TWOS },
        { tokens: ['(', END, '−', START, ')', '÷', HALF, '×', TIME], feedback: SUBTRACTED_ZERO },
        { tokens: [TIME, '×', '(', END, '−', START, ')', '÷', HALF], feedback: SUBTRACTED_ZERO },
        { tokens: [TIME, '÷', HALF, '×', '(', END, '−', START, ')'], feedback: SUBTRACTED_ZERO },
        { tokens: [FIRST, '×', TIME], feedback: SAME_EVERY_SECOND },
        { tokens: [FIRST, '×', HALF], feedback: SAME_EVERY_SECOND },
        { tokens: [END, '×', TIME], feedback: END_TIMES_TWO },
        { tokens: [END, '×', HALF], feedback: END_TIMES_TWO },
        {
          tokens: ['(', START, '+', END, ')', '÷', HALF],
          feedback: '(0 + 20) ÷ 2 是這 2 秒的平均速度，這步對了。不過那是速度，題目問的是落下幾公尺：還要乘上時間。',
        },
        {
          // 省略「0 +」、只算到平均速度：這一步對，但還沒乘時間。
          tokens: [END, '÷', HALF],
          feedback: '一開始的速度是 0，20 ÷ 2 就是這 2 秒的平均速度，這步對了。不過那是速度，題目問的是落下幾公尺：還要乘上時間。',
        },
        {
          // 取平均用了標著「時間」的 2，而且只算到平均速度。
          tokens: ['(', START, '+', END, ')', '÷', TIME],
          feedback: '括號裡把一開始和最後的速度加起來，想對了。不過你拿來除的是標著「時間」的 2：哪一塊 2 是用來取平均的？算出平均速度之後，題目問的是落下幾公尺，還少一步。',
        },
        // 少了括號：(0 + 20) ÷ 2 × 2、2 × (0 + 20) ÷ 2 去掉括號，0 和 20 兩種順序都列出來（+ 兩邊對調算同一個算式）。
        { tokens: [START, '+', END, '÷', HALF, '×', TIME], feedback: ADD_FIRST },
        { tokens: [END, '+', START, '÷', HALF, '×', TIME], feedback: ADD_FIRST },
        { tokens: [TIME, '×', START, '+', END, '÷', HALF], feedback: ADD_FIRST },
        { tokens: [TIME, '×', END, '+', START, '÷', HALF], feedback: ADD_FIRST },
        // 把 0 放在最前面，再接上先乘時間的寫法：一樣只有一個速度被取平均。
        { tokens: [START, '+', TIME, '×', END, '÷', HALF], feedback: ADD_FIRST },
        { tokens: [END, '+', TIME, '×', START, '÷', HALF], feedback: ADD_FIRST },
        {
          tokens: ['(', START, '+', END, ')', '×', TIME],
          feedback: '你乘上了時間，很好。不過 0 + 20 = 20，就是最後那一刻的速度，還不是平均速度。平均速度要在 0 和 20 的正中間：加起來之後還少一步。',
        },
        {
          tokens: [END],
          feedback: '20 是 2 秒最後那一刻的速度，單位是公尺/秒，不是落下的距離，數字碰巧一樣而已。距離 = 平均速度 × 時間。',
        },
      ],
      answer: 20,
      unit: '公尺',
      // 好幾種寫法都算對，所以第 2 步的回饋不引用某一種算式，也不說先算哪一段。
      wrongAnswers: [
        {
          value: 40,
          feedback: '你乘上了 2 秒，很好。不過拼好的算式裡還有取平均的 ÷ 2：球一路在加速，沒有 2 秒都保持 20 公尺/秒。',
        },
        {
          value: 10,
          feedback: '10 公尺/秒是這 2 秒的平均速度，這個沒錯。不過拼好的算式裡還要乘上時間：題目問的是落下幾公尺。',
        },
      ],
      explanation: '(0 + 20) ÷ 2 = 10 公尺/秒，10 × 2 = 20 公尺。不是 5 × 2 = 10 公尺：球越落越快，第 2 秒落下的比第 1 秒多。2 秒時的速度 20 公尺/秒和落下的 20 公尺，數字碰巧一樣，一個是速度、一個是距離。',
      guide: [
        {
          kind: 'number',
          id: 'two-second-average',
          prompt: '先找平均速度：從放手到 2 秒，速度從 0 增加到 20 公尺/秒，加速度不變。這 2 秒的平均速度是多少？',
          answer: 10,
          unit: '公尺/秒',
          wrongAnswers: [
            { value: 20, feedback: '20 是 2 秒最後那一刻的速度，這 2 秒內大部分時間都比 20 慢。一開始的速度也要算進去。' },
          ],
          explanation: '(0 + 20) ÷ 2 = 10 公尺/秒。距離 = 平均速度 × 時間：回到原題，把平均速度和時間拼起來。',
        },
      ],
    },
    {
      kind: 'number',
      id: 'second-second',
      prompt: '從放手到 1 秒，一共落下 5 公尺；從放手到 2 秒，一共落下 20 公尺。只看第 2 秒內（1 秒到 2 秒），落下了幾公尺？',
      answer: 15,
      unit: '公尺',
      wrongAnswers: [
        { value: 20, feedback: '20 公尺是從放手到 2 秒一共落下的距離，這沒錯。不過裡面也包含了第 1 秒落下的那一段。只看 1 秒到 2 秒，要拿掉哪一段？' },
        { value: 25, feedback: '5 和 20 都用上了。不過 20 公尺已經包含第 1 秒的 5 公尺，加起來就把第 1 秒算了兩次。' },
        { value: 10, feedback: '把 20 公尺平分成兩秒，是假設每一秒落下一樣多。第 1 秒只落下 5 公尺，第 2 秒呢？' },
        { value: 5, feedback: '5 公尺是第 1 秒落下的距離。第 2 秒球比較快，落下的會和第 1 秒一樣多嗎？' },
      ],
      explanation: '20 − 5 = 15 公尺。第 1 秒落下 5 公尺，第 2 秒落下 15 公尺：球越落越快，每一秒落下的距離越來越長。',
    },
  ],
};

export default falling;
