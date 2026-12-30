// 2-3 作用力與反作用力。課程內容採用 CC BY-SA 4.0，見 ../LICENSE.md。
// 穿直排輪推牆、在小船上丟球：你推東西，東西同時推你（牛頓第三定律）。
// 兩個力一樣大、方向相反、同時出現，推在不同的東西上，所以不會抵消；力一樣大時，質量小的加速度大（a = F ÷ m）。
import type { Lesson } from '../../lib/types';

const actionReaction: Lesson = {
  id: '2-3',
  title: '作用力與反作用力',
  steps: [
    {
      kind: 'choice',
      id: 'skate-wall',
      prompt: '你穿著直排輪，站在一面牆前面，用手推牆。你會怎樣？',
      options: [
        {
          id: 'forward',
          label: '往前，貼到牆上',
          feedback: '你用力往前推，覺得身體會跟著往前，這很自然。不過牆不會動，你的手推不過去。用力推的那一下，你的手掌有什麼感覺？',
        },
        { id: 'back', label: '往後滑' },
        {
          id: 'stay',
          label: '還在原地，因為輪子光滑、摩擦力小，而牆壁不會動',
          feedback:
            '牆壁不會動、輪子的摩擦力小，這兩點你都說對了。不過摩擦力小，代表腳下的地面擋不住你。地面擋不住的時候，你是比較容易站穩，還是比較容易被推動？',
        },
      ],
      answer: 'back',
      explanation: '你會往後滑。輪子的摩擦力小，地面擋不住你，所以反而更容易被推動。',
    },
    {
      kind: 'choice',
      id: 'who-pushed',
      prompt: '你往後滑了。是誰把你往後推的？',
      options: [
        { id: 'wall', label: '牆' },
        {
          id: 'self',
          label: '我自己',
          feedback: '力確實是你出的，這點沒錯。不過你的力推在牆上，不是推在自己身上。那推在你身上的力，是從哪裡來的？',
        },
        {
          id: 'friction',
          label: '摩擦力',
          feedback:
            '你想到要找一個力，這個方向對了。不過這裡的摩擦力只會擋住你滑動，讓你慢下來，不會把你推走。要把你往後推，得有東西碰著你。剛剛你碰到了什麼？',
        },
      ],
      answer: 'wall',
      explanation: '是牆。你推牆的同時，牆也推你，所以你往後滑。',
    },
    {
      kind: 'concept',
      id: 'third-law',
      title: '作用力與反作用力',
      body: [
        '你推牆，是作用力；牆同時推你，是反作用力。',
        '這兩個力一樣大、方向相反，而且同時出現、同時消失。',
        '它們推在不同的東西上：一個在牆上，一個在你身上，所以不會互相抵消。',
        '這叫做牛頓第三定律。',
      ],
    },
    {
      kind: 'choice',
      id: 'cancel',
      prompt: '划船時，槳把水往後推，水同時把槳往前推。只看這兩個力，為什麼船仍能向前加速？',
      options: [
        { id: 'larger', label: '水推槳的力比較大', feedback: '槳推水和水推槳是同一次互動。這一對力的大小有差別嗎？' },
        { id: 'no', label: '向後的力作用在水上' },
        { id: 'later', label: '槳離開水後才受到推力', feedback: '槳已經離開水面時，水還能推著槳嗎？想想兩個力出現的時刻。' },
      ],
      answer: 'no',
      explanation: '把人、船和槳一起圈起來，水推槳的力向前。另一個力是槳向後推水，作用在圈外的水上，兩個力無法在船上抵消。',
    },
    {
      kind: 'choice',
      id: 'boat-throw',
      prompt: '你抱著球坐在船上，人、船和球原本都靜止。你把球水平往正前方丟出，忽略水和空氣的阻力。球剛離手時，你和船這個整體往哪個方向移動？',
      options: [
        {
          id: 'forward',
          label: '跟著球往前',
          feedback: '丟球時身體會往前傾，很容易覺得船也會往前。不過你的手是把球往前推。球被推的同時，也在推你的手：往哪個方向？',
        },
        {
          id: 'still',
          label: '留在原地',
          feedback: '船比球重很多，看起來好像不會動，這很自然。不過丟球時你用力推了球。用剛學的想一想：球有沒有也推你？',
        },
        { id: 'backward', label: '往後移動' },
        {
          id: 'wobble',
          label: '往正側方移動',
          feedback: '你的手把球往正前方推。球推手的力會偏向側面，還是沿著同一條直線？',
        },
      ],
      answer: 'backward',
      explanation: '手把球往前推，球同時把手往後推。把你和船當成一個整體，球給這個整體向後的推力，所以整體往後移動。',
      guide: [
        {
          kind: 'choice',
          id: 'boat-ball-pushes',
          prompt: '先只看手和球。手把球往前推的時候，球推手往哪裡？',
          options: [
            {
              id: 'forward',
              label: '往前',
              feedback: '球往前飛，這點沒錯。不過那是手推球的方向。反過來，球推手的力，和手推球的力方向一樣，還是相反？',
            },
            { id: 'backward', label: '往後' },
          ],
          answer: 'backward',
          explanation: '手推球往前，球同時推手往後。這就是作用力與反作用力。',
        },
        {
          kind: 'choice',
          id: 'boat-direction',
          prompt: '球把你的手往後推。把你和船當成一個原本靜止的整體，忽略阻力，這個整體會往哪裡動？',
          options: [
            { id: 'opposite', label: '往反方向移動，也就是往後' },
            {
              id: 'with-ball',
              label: '和球一樣往前',
              feedback: '往前飛的是球。推在你身上的，是球推手的那個力。它往哪個方向，你和船就會往哪裡動。',
            },
          ],
          answer: 'opposite',
          explanation: '球推手往後，你和船這個整體就往後移動，方向和球相反。',
        },
      ],
    },
    {
      kind: 'choice',
      id: 'ball-vs-boat',
      prompt: '丟球時，手推球和球推手的力一樣大，作用時間也相同。忽略阻力，為什麼球往前飛得快，你和船這個整體往後移動得慢？',
      options: [
        { id: 'mass', label: '因為球的質量比人和船的總質量小很多' },
        {
          id: 'mass-and-drag',
          label: '因為球的質量小、阻力小',
          feedback: '質量小，這點你說對了，這正是關鍵。不過阻力不是主要的原因。想想看：就算完全沒有阻力，球會不會還是比船快很多？',
        },
        {
          id: 'bigger-force',
          label: '其實球受到的力比較大',
          feedback: '球飛得快，很容易讓人覺得它被推得比較用力。不過作用力與反作用力一樣大。力一樣大的時候，2-1 學過要看什麼？',
        },
      ],
      answer: 'mass',
      explanation: '球和人船整體受到的水平合力一樣大。根據 a = F ÷ m，球的質量小得多，加速度也大得多，所以同一段時間內速度改變得更多。',
      guide: [
        {
          kind: 'concept',
          id: 'ball-vs-boat-mass',
          title: '力一樣大，看質量',
          body: [
            '2-1 學過：一樣的力，質量越大，加速度越小。',
            '寫成 a = F ÷ m：力除以質量，就是加速度。',
            '阻力不是主要的原因：就算完全沒有阻力，質量小的那個還是快很多。',
          ],
        },
        {
          kind: 'number',
          id: 'ball-vs-boat-accel',
          prompt: '球和人船整體各受到大小為 10 N 的水平合力。球是 1 公斤，你和船合計 100 公斤。人船整體的加速度大小是多少？',
          answer: 0.1,
          unit: '公尺/秒²',
          wrongAnswers: [
            {
              value: 1000,
              feedback: '力和質量都用上了。不過 10 × 100 是相乘：船比球重那麼多，加速度反而變大了嗎？a = F ÷ m，再算一次。',
            },
            { value: 10, feedback: '10 公尺/秒² 是球的加速度：10 ÷ 1 = 10。這題問的是人船整體。你和船加起來是幾公斤？' },
          ],
          explanation: '人船整體的加速度大小是 10 ÷ 100 = 0.1 公尺/秒²，球的是 10 ÷ 1 = 10 公尺/秒²，剛好是前者的 100 倍。',
        },
      ],
    },
  ],
};

export default actionReaction;
