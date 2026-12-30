import { Lab } from './Lab';
import { useState } from 'react';
import { SimRange } from './SimRange';

const rad = Math.PI / 180;

// 局部座標以入射點為原點，向上為 0 度。箭頭畫在中途，垂直入射時可同時看見去回兩個方向。
function Ray({ angle, incoming = false }: { angle: number; incoming?: boolean }) {
  return (
    <g transform={`rotate(${angle})`} color={incoming ? 'var(--wrong)' : 'var(--info)'}>
      <path d="M0 0V-106" stroke="currentColor" strokeWidth="3" className="lab-glow"/>
      <path d={incoming ? 'M0 -106V0' : 'M0 0V-106'} stroke="white" strokeDasharray="3 21" strokeWidth="2" className="lab-flow"/>
      {incoming && <g transform="translate(0 -106)">
        <circle r="12" fill="#ffb84a" opacity=".25" />
        <circle r="7" fill="#ffae68" stroke="#fff7c4" strokeWidth="2"/>
      </g>}
      <path d="M-6 5L0 -7L6 5Z" transform={incoming ? 'translate(0 -80) rotate(180)' : 'translate(0 -55)'} />
    </g>
  );
}

export function RaysSim({ mode }: { mode: 'reflection' | 'refraction' }) {
  const mirror = mode === 'reflection';
  const [degrees, setDegrees] = useState(35);
  const [fromWater, setFromWater] = useState(false);
  const sine = Math.sin(degrees * rad) * (fromWater ? 1.33 : 1 / 1.33);
  const total = !mirror && sine > 1;
  const angle = mirror || total ? degrees : Math.asin(sine) / rad;
  const result = mirror ? `反射角 ${degrees}°`
    : total ? `全反射，反射角 ${degrees}°` : `折射角約 ${Number(angle.toFixed(1))}°`;
  const source = fromWater ? '水' : '空氣';
  const target = mirror ? '鏡面' : fromWater ? '空氣' : '水';
  function aim(event: React.PointerEvent<SVGSVGElement>) {
    const svg = event.currentTarget;
    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse());
    const angle = Math.atan2(Math.max(0, 160 - point.x), Math.max(0, fromWater ? point.y - 140 : 140 - point.y)) / rad;
    setDegrees(Math.round(Math.min(85, Math.max(0, angle))));
  }

  return (
    <Lab title={mirror ? "鏡面反射" : "水面折射"} reading={result} looping scene={
      <svg className="lab-figure ray-drag"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); aim(e); }}
        onPointerMove={(e) => { if (e.currentTarget.hasPointerCapture(e.pointerId)) aim(e); }}
        viewBox={mirror ? '0 0 320 168' : '0 0 320 280'} role="img"
        aria-label={`從${source}射向${target}，入射角 ${degrees}°，${result}`}>
        {!mirror && <g transform="translate(0 140)">
          <rect width="320" height="140" fill="#169ae2" opacity=".26" rx="6"/>
          {[16,56,283,305].map((x,i) => <circle key={x} cx={x} cy={45+i*16} r={3+i%3} stroke="#64dbff" opacity=".45" fill="none"/>)}
        </g>}
        <path d="M0 140H320" stroke="currentColor" strokeWidth={mirror ? 5 : 2} />
        {mirror && <path d="M0 150H320" stroke="#9cbfff" opacity=".3" strokeDasharray="3 5" strokeWidth="12"/>}
        <text x="32" y="25">空氣</text>
        <text x="32" y={mirror ? 161 : 263}>{mirror ? '鏡面' : '水'}</text>
        <text x="160" y="21" fill="var(--text-muted)">法線</text>
        {/* 介面固定，切換方向只鏡射光線和角度。 */}
        <g className="ray-paths" transform={fromWater ? 'translate(160 140) scale(1 -1)' : 'translate(160 140)'}>
          <path d="M0 -113V113" stroke="var(--text-muted)" strokeDasharray="5 4" strokeWidth="1.6" />
          <g transform={mirror || total ? undefined : 'scale(1 -1)'}>
            <path d={`M0 -41 A41 41 0 0 1 ${41 * Math.sin(angle * rad)} ${-41 * Math.cos(angle * rad)}`} fill="none" stroke="#60daff" strokeWidth="2"/>
          </g>
          <Ray angle={-degrees} incoming />
          <Ray angle={mirror || total ? angle : 180 - angle} />
          {degrees > 0 && <path d={`M0 -34 A34 34 0 0 0 ${-34 * Math.sin(degrees * rad)} ${-34 * Math.cos(degrees * rad)}`}
            fill="none" stroke="var(--wrong)" strokeWidth="2" />}
        </g>
      </svg>
    }>
      {!mirror && (
        <div className="sim-options" role="group" aria-label="光的方向">
          <button type="button" aria-pressed={!fromWater} onClick={() => setFromWater(false)}>空氣到水</button>
          <button type="button" aria-pressed={fromWater} onClick={() => setFromWater(true)}>水到空氣</button>
        </div>
      )}
      <div className="sim-note">拖動圖上的橙色光源，或用滑桿調整角度。</div>
      <SimRange label="入射角" unit="度" value={degrees} min={0} max={85} step={1} onChange={setDegrees} />
      <div className="sim-note">{mirror ? '箭頭向著鏡面的是入射光，離開的是反射光。'
        : '空氣折射率取 1，水取 1.33。有折射時只畫折射光，省略反射光。'}</div>
    </Lab>
  );
}

// 水平每公分 4 像素，焦距 10 公分。兩條主光線分別通過像方焦點與透鏡中心。
function Arrow({ x, y, image = false, labelGap = 10 }: { x: number; y: number; image?: boolean; labelGap?: number }) {
  return (
    <g transform={`translate(${x} 0)`} color={image ? 'var(--primary-text)' : 'var(--wrong)'}>
      <path className="lab-glow" d={`M0 0V${y}`} stroke="currentColor" strokeWidth="5" />
      <path d="M0 0l-8 12H8Z" transform={`translate(0 ${y}) rotate(${y > 0 ? 180 : 0})`} />
      <text y={y > 0 ? y + 21 : y - labelGap}>{image ? '像' : '物'}</text>
    </g>
  );
}

export function LensSim() {
  const [distance, setDistance] = useState(30);
  const f = 10;
  const image = distance === f ? null : f * distance / (distance - f);
  const size = image === null ? 0 : Math.abs(image) / distance;
  const result = image === null ? '出射光平行，有限距離內無法成像'
    : `${image > 0 ? '另一側' : '同側'} ${Math.abs(image)} 公分，${image > 0 ? '倒立實像' : '正立虛像'}，像高是物高的 ${size} 倍`;
  const height = 30;
  const slope = height / (distance * 4);
  const end = Math.min(131, 96 / slope);
  return (
    <Lab title="凸透鏡成像" reading={result} looping scene={
      <svg className="lab-figure" viewBox="0 0 320 232" role="img" aria-label={`物距 ${distance} 公分，${result}`}>
        <g transform="translate(160 112)">
          <path d="M-154 0H154" stroke="var(--border-strong)" strokeWidth="2" />
          <path d="M0 -90 Q27 0 0 90 Q-27 0 0 -90Z" fill="var(--info-soft)" stroke="var(--info)" strokeWidth="1.6" />
          {[-40, 40].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <circle r="3.5" /><text y={x > 0 ? -12 : 23} x={x > 0 ? 10 : 0} fontSize="14">焦點</text>
            </g>
          ))}
          <g fill="none" stroke="var(--info)" strokeWidth="2">
            {[`M${-4 * distance} -30H0L131 68.25`, `M${-4 * distance} -30L${end} ${end * slope}`].map((path, i) =>
              <g key={i} stroke={i ? '#ffca67' : '#60daff'}>
                <path d={path} />
                <path d={path} strokeDasharray="4 20" stroke="#fff" className="lab-flow"/>
              </g>
            )}
            {image !== null && image < 0 && <path d={`M0 -30L${4 * image} ${4 * image * slope}L0 0`} strokeDasharray="5 4" />}
          </g>
          <Arrow x={-4 * distance} y={-height} labelGap={distance < f ? 27 : 10} />
          {image !== null && <g key={distance} className="lab-pop"><Arrow x={4 * image} y={4 * image * slope} image /></g>}
        </g>
      </svg>
    }>
      <div className="sim-options" role="group" aria-label="物距（公分）">
        {[30, 20, 15, 10, 5].map((d) => (
          <button key={d} type="button" aria-pressed={distance === d} onClick={() => setDistance(d)}>{d}</button>
        ))}
      </div>
      <div className="sim-note">物距 {distance} 公分，焦距 10 公分。{distance < f && '虛線是反向延長線。'}</div>
    </Lab>
  );
}
