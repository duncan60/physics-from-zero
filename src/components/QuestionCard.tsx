import { useEffect, useId, useRef, useState } from 'react';
import { blankCells, checkChoice, checkNumber, checkTable, formatNumber, hasUnitAfterNumber, parseNumberInput } from '../lib/answer';
import type { CheckResult } from '../lib/answer';
import { acceptedNote, checkFormula, formulaTiles, parseFormula } from '../lib/formula';
import { checkSlider } from '../lib/slider';
import type { CheckOutcome, FormulaStep, QuestionStep } from '../lib/types';
import { CartAnim } from './sims/CartAnim';
import { ChoiceInput } from './steps/ChoiceInput';
import { FormulaInput, shownFormula, spokenFormula } from './steps/FormulaInput';
import { NumberInput } from './steps/NumberInput';
import { SliderInput } from './steps/SliderInput';
import { TableInput } from './steps/TableInput';
import { VtGraphView } from './steps/VtGraphView';
import { useActionGuard } from './useActionGuard';

// answering：作答中；correct：答對了；wrong：還不對；revealed：看了解答。
type Phase = 'answering' | 'correct' | 'wrong' | 'revealed';

const NEED_NUMBER = '請先輸入數字';
const NUMBER_ONLY = '只要填數字，不用寫單位';
// 拼算式的第 2 步不接受分數（18/6）：要自己算出答案，填一個數字。
const NEED_ANSWER_NUMBER = '請算出答案，填一個數字';
const NEED_CHOICE = '請先選一個答案';
const NEED_FORMULA = '請先拼出算式';
const NEED_SLIDE = '請先拉動滑桿';
// 拼得不完整（括號不成對、符號在頭尾、兩個數字或符號連在一起）：算一次答錯，但告訴學習者錯在哪一類。
const INCOMPLETE_FORMULA = '算式還沒拼完：括號要成對，符號兩邊都要有數字。';
// 答錯、又沒有對應的回饋時，「還不對」下面的通用提示，不會只剩一句「還不對」。
const NUMBER_RETRY_HINT = '檢查一下：用的是哪個公式？正負號和小數點對嗎？';
const FORMULA_RETRY_HINT = '先找出題目要求的量，再看數字的單位。運算順序、符號和括號都對嗎？';
const GUIDE_SUGGESTION = '也可以按「一步一步來」。';
// 表格題沒有自己的 retryHint 時用這一句（寫給每一格依序變化的表格）。
const TABLE_RETRY_HINT = '標出來的格子再看一次：每一格之間變化的量一樣嗎？';

/**
 * 答錯、沒有對應的回饋時的通用提示：數字題和拼算式的第 2 步（算出答案）是同一句，有「一步一步來」按鈕時再提一下它；
 * 表格題用那一題自己的 retryHint，沒有的話請他再看標出來的格子。其他（選擇題、滑桿）的回饋都由內容提供，這裡不補。
 */
function retryHint(step: QuestionStep, formulaDone: boolean, canGuide: boolean): string | null {
  if (step.kind === 'table') return step.retryHint ?? TABLE_RETRY_HINT;
  if (step.kind === 'number' || step.kind === 'formula') {
    const hint = step.kind === 'formula' && !formulaDone ? FORMULA_RETRY_HINT : NUMBER_RETRY_HINT;
    return canGuide ? hint + GUIDE_SUGGESTION : hint;
  }
  return null;
}

/** 答案列上的磚塊（tiles 的索引）換成算式：有標示的磚塊是「數值|標示」，照用途判斷，不只看數值。 */
function placedTokens(step: FormulaStep, placed: number[]): string[] {
  const tokens = formulaTiles(step);
  return placed.map((tile) => tokens[tile]);
}

function withUnit(value: number, unit: string | undefined): string {
  return unit === undefined ? formatNumber(value) : `${formatNumber(value)} ${unit}`;
}

/** 看解答的一行：畫面上的文字，以及（需要時）給螢幕閱讀器念的版本。 */
interface SolutionLine {
  text: string;
  spoken?: string;
}

/**
 * 看解答時，「正確答案」下面的幾行。表格題的答案直接填進格子裡，所以沒有；
 * 拼算式同時顯示正確算式（第一個可接受的寫法，磚塊用空白隔開；有標示的磚塊寫成「20（力）」）和答案。
 * 算式裡的括號和符號，螢幕閱讀器念的是和磚塊一樣的名稱（「左括號」「除以」「20（力）」）。
 */
function solutionLines(step: QuestionStep): SolutionLine[] {
  switch (step.kind) {
    case 'choice': {
      const label = step.options.find((option) => option.id === step.answer)?.label;
      return label === undefined ? [] : [{ text: label }];
    }
    case 'number':
      return [{ text: withUnit(step.answer, step.unit) }];
    case 'table':
      return [];
    case 'formula': {
      const formula = step.accepted.length > 0 ? [{ text: shownFormula(step.accepted[0]), spoken: spokenFormula(step.accepted[0]) }] : [];
      return [...formula, { text: withUnit(step.answer, step.unit) }];
    }
    case 'slider':
      return [{ text: withUnit(step.answer, step.unit) }];
  }
}

/**
 * 一道題目：作答 →「檢查」→ 答對、答錯或看解答。
 * 拼算式分兩步：先拼算式（拼對了才出現第 2 步），再填算出來的數字；兩步都在「作答中」這個階段裡。
 * `onFinish(cleanFirstTry)`：第一次檢查就答對、也沒有看解答時是 true（拼算式要兩步都第一次就對）。輸入無效（沒填、沒選、沒拼、滑桿沒拉過）不算一次作答。
 * 只有同時傳入 `onRequestGuide`、題目也有 `guide` 時，答錯才會出現「一步一步來」；否則是「再試一次」。
 * `guideCompleted`：這一題的引導已經走完過一次。這時答錯的主要按鈕改回「再試一次」，引導變成次要按鈕「再看一次引導」（和「看解答」並排），
 * 不會每答錯一次就整套重來。
 * 按「一步一步來」（或「再看一次引導」）時，拼算式如果已經拼對（在第 2 步答錯），`onRequestGuide` 會收到拼好的算式（tiles 的索引），否則是 null。
 * 拼算式在第 1 步答錯、按「再試一次」：答案列清空，磚塊全部回到下方原本的位置，重新拼；第 2 步答錯時算式已經拼對、鎖定，不會清掉。
 * 引導結束、這一題重新出現時，把它傳回 `builtFormula`：算式一開始就放在答案列上、鎖定，直接從第 2 步開始，不用重拼。
 * `onCheck(outcome)`：每次按「檢查」、答案有效（不論對錯）時呼叫，告訴外面這次的結果：
 * 答對是 'correct'、答錯是 'wrong'；拼算式第 1 步拼對了（還要算答案）是 'partial'。
 */
export function QuestionCard(props: {
  step: QuestionStep;
  onFinish: (cleanFirstTry: boolean) => void;
  onRequestGuide?: (builtFormula: number[] | null) => void;
  onCheck?: (outcome: CheckOutcome) => void;
  builtFormula?: number[] | null;
  guideCompleted?: boolean;
}): React.JSX.Element {
  const { step, onFinish, onRequestGuide, onCheck, guideCompleted = false } = props;
  // 只有拼算式用得到：其他題型給了也不理。
  const builtFormula = step.kind === 'formula' ? (props.builtFormula ?? null) : null;
  const promptId = useId();
  const hintId = useId();
  const [phase, setPhase] = useState<Phase>('answering');
  const [hadWrong, setHadWrong] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [choice, setChoice] = useState<string | null>(null);
  const [numberRaw, setNumberRaw] = useState('');
  const [tableRaws, setTableRaws] = useState<string[]>(() => (step.kind === 'table' ? blankCells(step).map(() => '') : []));
  const [cellMarks, setCellMarks] = useState<(boolean | null)[]>([]);
  // 拼算式：答案列上的磚塊（tiles 的索引，依序），以及算式是不是已經拼對、進到第 2 步。
  // 從引導回來、算式之前已經拼對時（builtFormula），直接從第 2 步開始。
  const [placed, setPlaced] = useState<number[]>(() => builtFormula ?? []);
  const [formulaDone, setFormulaDone] = useState(builtFormula !== null);
  const [sliderValue, setSliderValue] = useState(() => (step.kind === 'slider' ? step.initial : 0));
  // 滑桿有沒有被動過：一開始的位置不是學習者選的，沒動過就按「檢查」只提示、不算一次作答。
  const [sliderMoved, setSliderMoved] = useState(false);
  const [retries, setRetries] = useState(0);
  const answerRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLButtonElement>(null);
  const stepTwoId = useId();
  // 每換一個階段（剛出現、檢查後、再試一次、算式拼對進到第 2 步），按鈕都先等一下才有反應，連點不會跳過回饋。
  const guard = useActionGuard(`${phase}:${formulaDone}`);

  const answering = phase === 'answering';
  // 拼算式：算式算對、但寫法省略了什麼（例如省略 + 0）時，在算式下面輕輕提醒正式寫法。
  // 從引導回來、算式已經放在答案列上時也看得到。只是多一句話，不改變對錯、也不影響「第一次就答對」。
  const formulaNote = step.kind === 'formula' && formulaDone ? acceptedNote(step, placedTokens(step, placed)) : null;
  const requestGuide = step.guide !== undefined && step.guide.length > 0 ? onRequestGuide : undefined;
  // 引導還沒走完過：答錯時主要按鈕是「一步一步來」。走完過了：主要按鈕是「再試一次」，引導改成次要按鈕「再看一次引導」。
  const guideFirst = guideCompleted ? undefined : requestGuide;
  const guideAgain = guideCompleted ? requestGuide : undefined;
  // 「還不對」下面那一句：題目給的回饋優先，沒有的話用通用提示（提不提「一步一步來」跟著那顆按鈕有沒有出現）。
  const wrongText = feedback ?? retryHint(step, formulaDone, guideFirst !== undefined);

  // 檢查之後，焦點移到主要按鈕（從輸入框按 Enter 檢查時，輸入框會被停用）。
  useEffect(() => {
    if (phase === 'answering') return;
    const button = primaryRef.current;
    button?.focus({ preventScroll: true });
    // 按檢查前焦點可能已在按鈕上。插入回饋後再次 focus 不會自動捲動。
    button?.scrollIntoView?.({ block: 'nearest' });
  }, [phase]);

  // 「再試一次」之後，焦點回到答案：答錯的第一格、選過的選項、輸入框（含滑桿），或是拼算式的答案列。
  useEffect(() => {
    if (retries === 0) return;
    const root = answerRef.current;
    const target =
      root?.querySelector<HTMLElement>('input[aria-invalid="true"], input:checked') ??
      root?.querySelector<HTMLElement>('input') ??
      root?.querySelector<HTMLElement>('.lp-formula-row');
    target?.focus();
  }, [retries]);

  // 算式拼對、出現第 2 步時（從引導回來直接在第 2 步也一樣），焦點移到數字輸入框。
  useEffect(() => {
    if (formulaDone) answerRef.current?.querySelector<HTMLInputElement>('input')?.focus();
  }, [formulaDone]);

  /** 這次「檢查」的結果；拼算式在第 1 步時看算式，第 2 步看數字。 */
  function evaluate(): CheckResult | 'invalid' {
    switch (step.kind) {
      case 'choice':
        return choice === null ? 'invalid' : checkChoice(step, choice);
      case 'number':
        return checkNumber(step, numberRaw);
      case 'table': {
        const checked = checkTable(step, tableRaws);
        if (checked === 'invalid') return 'invalid';
        setCellMarks(checked.cellCorrect);
        return checked.result;
      }
      case 'formula': {
        if (formulaDone) return checkNumber(step, numberRaw, { allowFraction: false }); // 要自己算出答案，不接受「18/6」
        // 什麼都沒放才是「請先拼出算式」；拼錯、亂拼都算答錯，亂拼的另外說明是哪裡沒拼完。
        if (placed.length === 0) return 'invalid';
        const tokens = placedTokens(step, placed);
        if (parseFormula(tokens) === null) return { correct: false, feedback: INCOMPLETE_FORMULA };
        return checkFormula(step, tokens);
      }
      case 'slider':
        return sliderMoved ? checkSlider(step, sliderValue) : 'invalid';
    }
  }

  function invalidHint(): string {
    switch (step.kind) {
      case 'choice':
        return NEED_CHOICE;
      case 'formula':
        if (!formulaDone) return NEED_FORMULA;
        // 第 2 步和數字題一樣；不同的是分數（18/6）也被擋下來，要說清楚是請他算出答案。
        if (parseNumberInput(numberRaw) !== null) return NEED_ANSWER_NUMBER;
        return hasUnitAfterNumber(numberRaw) ? NUMBER_ONLY : NEED_NUMBER;
      case 'number':
        return hasUnitAfterNumber(numberRaw) ? NUMBER_ONLY : NEED_NUMBER;
      case 'table':
        // 「10公尺」這種輸入：學習者打了數字，只是多打了單位，提示要說清楚是哪裡不對。
        return tableRaws.some((raw) => hasUnitAfterNumber(raw)) ? NUMBER_ONLY : NEED_NUMBER;
      case 'slider': // 還沒動過滑桿
        return NEED_SLIDE;
    }
  }

  function check(): void {
    if (!answering) return;
    const result = evaluate();
    if (result === 'invalid') {
      setHint(invalidHint());
      return;
    }
    setHint(null);
    if (result.correct && step.kind === 'formula' && !formulaDone) {
      onCheck?.('partial');
      setFormulaDone(true); // 算式對了，還在作答中：接著算答案
      return;
    }
    if (result.correct) {
      onCheck?.('correct');
      setPhase('correct');
      return;
    }
    onCheck?.('wrong');
    setHadWrong(true);
    setFeedback(result.feedback ?? null);
    setPhase('wrong');
  }

  function retry(): void {
    setPhase('answering');
    setFeedback(null);
    // 拼算式的第 1 步：答案列清空，磚塊全部回到下方原本的位置（第 2 步的算式已經拼對、鎖定，留著）。
    if (step.kind === 'formula' && !formulaDone) setPlaced([]);
    setRetries((n) => n + 1);
  }

  /** 進引導時要帶走的算式：拼對了（在第 2 步）才帶，回來時直接從第 2 步接著做。 */
  function builtSoFar(): number[] | null {
    return formulaDone ? placed : null;
  }

  function editTable(index: number, raw: string): void {
    setTableRaws((raws) => raws.map((value, i) => (i === index ? raw : value)));
    setCellMarks((marks) => marks.map((mark, i) => (i === index ? null : mark))); // 改過的格子不再標示對錯
    setHint(null);
  }

  const describedBy = hint === null ? undefined : hintId;
  const resultMark = phase === 'correct' ? 'correct' : phase === 'wrong' || phase === 'revealed' ? 'wrong' : null;

  function renderAnswer(): React.JSX.Element {
    switch (step.kind) {
      case 'choice': {
        const revealed = phase === 'revealed';
        const correctId = revealed ? step.answer : phase === 'correct' ? choice : null;
        const wrongId = phase === 'wrong' || (revealed && choice !== step.answer) ? choice : null;
        return (
          <ChoiceInput
            options={step.options}
            selected={choice}
            onSelect={(id) => {
              setChoice(id);
              setHint(null);
            }}
            disabled={!answering}
            correctId={correctId}
            wrongId={wrongId}
            labelledBy={promptId}
            describedBy={describedBy}
          />
        );
      }
      case 'number':
        return (
          <NumberInput
            value={numberRaw}
            onChange={(raw) => {
              setNumberRaw(raw);
              setHint(null);
            }}
            onEnter={check}
            disabled={!answering}
            unit={step.unit}
            mark={resultMark}
            invalid={hint !== null}
            labelledBy={promptId}
            describedBy={describedBy}
          />
        );
      case 'table':
        return (
          <TableInput
            step={step}
            values={tableRaws}
            onChange={editTable}
            onEnter={check}
            disabled={!answering}
            marks={cellMarks}
            revealed={phase === 'revealed'}
            labelledBy={promptId}
            describedBy={describedBy}
          />
        );
      case 'formula':
        return (
          <>
            <h2 className="lp-substep">
              第 1 步：拼算式
            </h2>
            <FormulaInput
              tiles={step.tiles}
              labels={step.tileLabels}
              placed={placed}
              onChange={(next) => {
                setPlaced(next);
                setHint(null);
              }}
              disabled={!answering || formulaDone}
              mark={formulaDone ? 'correct' : resultMark}
              describedBy={formulaDone ? undefined : describedBy}
            />
            {/* 省略了什麼的提醒：中性的提示，不說「答對了」（第 2 步還沒做完）。role="status" 的區域一直留在畫面上，
                提醒出現時念一次；之後答對、答錯、再試一次它都不動，不會重念。 */}
            <div className="lp-note" role="status">
              {formulaNote !== null && (
                <>
                  <p className="lp-note-title">提醒</p>
                  <p className="lp-note-text">{formulaNote}</p>
                </>
              )}
            </div>
            {formulaDone && (
              <>
                <h2 id={stepTwoId} className="lp-substep">
                  第 2 步：算出答案
                </h2>
                <NumberInput
                  value={numberRaw}
                  onChange={(raw) => {
                    setNumberRaw(raw);
                    setHint(null);
                  }}
                  onEnter={check}
                  disabled={!answering}
                  unit={step.unit}
                  mark={resultMark}
                  invalid={hint !== null}
                  labelledBy={`${stepTwoId} ${promptId}`}
                  describedBy={describedBy}
                />
              </>
            )}
          </>
        );
      case 'slider':
        return (
          <>
            {/* 一開始就畫出購物車和力的箭頭（跟著滑桿變長變短）；按「檢查」之後，答對答錯都用 a = F ÷ m 往前開。 */}
            <CartAnim mass={step.cartMass} force={sliderValue} max={step.max} quantity={step.quantity} unit={step.unit} moving={!answering} />
            <SliderInput
              step={step}
              value={sliderValue}
              onChange={(value) => {
                setSliderValue(value);
                setSliderMoved(true);
                setHint(null);
              }}
              onEnter={check}
              disabled={!answering}
              mark={resultMark}
              describedBy={describedBy}
            />
          </>
        );
    }
  }

  let primary: { label: string; action: () => void };
  if (phase === 'answering') primary = { label: '檢查', action: check };
  else if (phase === 'correct') primary = { label: '繼續', action: () => onFinish(!hadWrong) };
  else if (phase === 'revealed') primary = { label: '繼續', action: () => onFinish(false) };
  else if (guideFirst) primary = { label: '一步一步來', action: () => guideFirst(builtSoFar()) };
  else primary = { label: '再試一次', action: retry };

  const solution = solutionLines(step);
  // 選擇題、數字題、表格題可以帶一張速度–時間圖，畫在題目文字下面、作答區上面。
  const graph = 'graph' in step ? step.graph : undefined;

  return (
    <section className={`lp-card lp-card--${step.kind} lp-card--${phase}`}>
      <p id={promptId} className="lp-prompt">
        {step.prompt}
      </p>
      {graph !== undefined && <VtGraphView graph={graph} />}
      <div ref={answerRef} className="lp-answer">
        {renderAnswer()}
      </div>
      <p id={hintId} className="lp-hint" role="status">
        {hint}
      </p>
      <div className={answering ? 'lp-feedback' : `lp-feedback lp-feedback--${phase}`} role="status">
        {phase === 'correct' && (
          <>
            <p className="lp-feedback-title">答對了</p>
            <p className="lp-explanation">{step.explanation}</p>
          </>
        )}
        {phase === 'wrong' && (
          <>
            <p className="lp-feedback-title">還不對</p>
            {wrongText !== null && <p className="lp-feedback-text">{wrongText}</p>}
          </>
        )}
        {phase === 'revealed' && (
          <>
            <p className="lp-feedback-title">正確答案</p>
            {solution.map((line, i) => (
              <p key={i} className="lp-solution">
                {line.spoken === undefined ? (
                  line.text
                ) : (
                  <>
                    <span aria-hidden="true">{line.text}</span>
                    <span className="lp-sr-only">{line.spoken}</span>
                  </>
                )}
              </p>
            ))}
            <p className="lp-explanation">{step.explanation}</p>
          </>
        )}
      </div>
      <div className="lp-actions">
        {/* 同一顆按鈕依階段換文字，焦點留在原處，按 Enter 或空白鍵就能一路往下（每換一次階段先等 ACTION_GUARD_MS）。 */}
        <button ref={primaryRef} type="button" {...guard(() => primary.action(), 'lp-button lp-button--primary')}>
          {primary.label}
        </button>
        {phase === 'wrong' && guideAgain && (
          <button type="button" {...guard(() => guideAgain(builtSoFar()), 'lp-button lp-button--secondary')}>
            再看一次引導
          </button>
        )}
        {phase === 'wrong' && (
          <button type="button" {...guard(() => setPhase('revealed'), 'lp-button lp-button--secondary')}>
            看解答
          </button>
        )}
      </div>
    </section>
  );
}
