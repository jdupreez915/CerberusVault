/**
 * DAILY VIDEO — 2026-12-04 · format C (product demo) · Supplier Sourcing System.
 * Idea (example figures): a supplier list sorted by quote re-sorts itself once landed cost is added.
 *   Yiwu Homeline   3.95 + 2.15 ship (air) + 1.19 duty + 0.40 fees + 0.24 payment = 7.93
 *   Shenzhen Brightway 4.40 + 0.95 ship (sea) + 1.32 duty + 0.40 fees + 0.24 payment = 7.31  ← recommended
 *   Dallas Prime    6.95 + 0.40 ship + 0 duty + 0.30 fees + 0.24 payment = 7.89
 * Timeline (s): 0 hook + list sorted by quote · 0.3 underline · 1.2 "landed: $?.??" sticker · 2.4 shipping added (3D segments grow)
 *               · 3.6 duty · 4.8 fees · 6.2 re-sort by landed cost (rows swap) · 7.0 punch-in + "MOST EXPENSIVE" badge
 *               · 8.4 debate bubble · 10.4 payoff ($7.31, 3D ring) · 12.6 end card · 15.0 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Drifters, PayoffRing} from './components/Lanes3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['Cheapest quote.', 'Most [expensive]', 'unit.'],
  tag: {at: 1.2, text: 'landed: $?.??'},
  // segments: product, shipping, duty, fees + payment
  suppliers: [
    {name: 'Yiwu Homeline', note: 'China · air freight', seg: [3.95, 2.15, 1.19, 0.64]},
    {name: 'Shenzhen Brightway', note: 'China · sea freight', seg: [4.40, 0.95, 1.32, 0.64]},
    {name: 'Dallas Prime', note: 'US stock · no duty', seg: [6.95, 0.40, 0.00, 0.54]},
  ],
  quoteOrder: [0, 1, 2], landedOrder: [1, 2, 0], worst: 0, best: 1,
  segLabels: ['quote', '+ shipping', '+ duty', '+ fees & payment'],
  segColors: ['#efe8e2', '#f2a65a', '#e5383b', '#b07cff'],
  scaleMax: 8.2,
  badge: 'CHEAPEST QUOTE → MOST EXPENSIVE',
  captions: [
    {at: 2.4, text: '+ [shipping]'}, {at: 3.6, text: '+ [duty]'}, {at: 4.8, text: '+ [fees]'},
    {at: 6.2, text: 'Now [re-sort]'}, {at: 7.0, text: 'Wrong [winner]'}, {at: 8.4, text: '[Hot] take:'}, {at: 10.4, text: 'The [real] pick'},
  ],
  debate: 'The unit price is the\nleast useful number\n[on a supplier quote.]',
  payoff: {kicker: 'RECOMMENDED · LANDED / UNIT', value: '$7.31', name: 'Shenzhen Brightway', formula: '4.40 product + 0.95 shipping + 1.32 duty\n+ 0.40 fees + 0.24 payment fee', note: 'example · Supplier Sourcing System'},
  end: {line1: 'Sort by landed cost.', line2: 'Not by the quote.', product: 'Supplier Sourcing System', pillSize: 38},
  t: {seg: [0, 2.4, 3.6, 4.8], segDur: 0.7, resort: 6.2, resortDur: 0.7, focus: 7.0, debate: 8.4, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const SLOT = [625, 855, 1085]; const ROW_H = 200; const TRACK_X = 106; const TRACK_W = 828; const TRACK_DY = 150;
const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];
const money = (v: number) => `$${v.toFixed(2)}`;

/** Row top for supplier s at time t (slides from quote order to landed order). */
const rowTop = (s: number, t: number) => {
  const a = SLOT[CONFIG.quoteOrder.indexOf(s)], b = SLOT[CONFIG.landedOrder.indexOf(s)];
  const p = easeOut((t - CONFIG.t.resort) / CONFIG.t.resortDur);
  const arc = Math.sin(Math.PI * clamp((t - CONFIG.t.resort) / CONFIG.t.resortDur)) * (s === CONFIG.worst ? 0 : 0);
  return a + (b - a) * p + arc;
};
const segP = (k: number, t: number) => k === 0 ? 1 : easeOut((t - CONFIG.t.seg[k]) / CONFIG.t.segDur);
const running = (s: number, t: number) => CONFIG.suppliers[s].seg.reduce((acc, v, k) => acc + v * segP(k, t), 0);

/** Real 3D cost stack per row: one box per cost segment, growing in as each cost is added. */
const Stack3D: React.FC<{t: number}> = ({t}) => (<>
  {CONFIG.suppliers.map((sp, s) => {
    let x = TRACK_X + (s === CONFIG.worst ? 70 * Math.sin(Math.PI * clamp((t - CONFIG.t.resort) / CONFIG.t.resortDur)) : 0); const y = rowTop(s, t) + TRACK_DY;
    return sp.seg.map((v, k) => {
      const w = Math.max(0.5, (v / CONFIG.scaleMax) * TRACK_W * segP(k, t));
      const pop = k > 0 && t >= CONFIG.t.seg[k] ? 1 + 0.35 * (1 - clamp((t - CONFIG.t.seg[k]) / 0.5)) : 1;
      const [cx, cy] = px(x + w / 2, y); x += w;
      if (v === 0 || (k > 0 && t < CONFIG.t.seg[k])) return null;
      return (<mesh key={`${s}-${k}`} position={[cx, cy, 40]} rotation={[-0.45, 0.1 * Math.sin(t * 1.4 + s), 0]} scale={[1, pop, pop]}>
        <boxGeometry args={[w - 3, 34, 26]} />
        <meshStandardMaterial color={CONFIG.segColors[k]} metalness={0.25} roughness={0.35} emissive={CONFIG.segColors[k]} emissiveIntensity={0.12} />
      </mesh>);
    });
  })}
</>);

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate;
  const hookZoom = t < 2.4 ? 1 + 0.04 * easeOut((t - 1.2) / 0.4) : 1;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : hookZoom;
  const worstTop = SLOT[CONFIG.landedOrder.indexOf(CONFIG.worst)];
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const sorted = t >= T.resort + 0.2;
  const curSeg = [...T.seg].reverse().findIndex((s) => t >= s); const segIdx = 3 - curSeg;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? `540px ${worstTop + 100}px` : '540px 700px'}}>
                <Hook lines={CONFIG.hook} size={112} outAtS={2.2} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {/* sort header */}
        <div style={{position: 'absolute', left: 70, top: 530, width: 900, height: 70, display: 'flex', alignItems: 'center', gap: 18, zIndex: 20, opacity: 1 - out}}>
          <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 3, color: C.muted}}>SORTED BY</div>
          <div style={{fontSize: 34, fontWeight: 900, padding: '8px 22px', borderRadius: 999, color: C.bg, background: sorted ? C.green : C.white,
            transformOrigin: '0 50%', transform: `scale(${sorted ? 1 + 0.25 * (1 - clamp((t - T.resort - 0.2) / 0.3)) : 1})`}}>{sorted ? 'LANDED COST ▲' : 'QUOTE ▲'}</div>
          {t >= T.seg[1] && t < T.resort + 0.2 && <div style={{marginLeft: 'auto', fontSize: 28, fontWeight: 800, color: CONFIG.segColors[segIdx]}}>{CONFIG.segLabels[segIdx]}</div>}
        </div>
        {CONFIG.suppliers.map((sp, s) => {
          const top = rowTop(s, t); const rank = (sorted ? CONFIG.landedOrder : CONFIG.quoteOrder).indexOf(s) + 1;
          const isWorst = s === CONFIG.worst, isBest = s === CONFIG.best;
          const bad = sorted && isWorst, good = sorted && isBest;
          const shake = bad && t < T.focus + 0.4 && t >= T.focus ? Math.sin((t - T.focus) * 60) * 10 * (1 - clamp((t - T.focus) / 0.4)) : 0;
          const dim = focus && !isWorst ? 0.35 : 1;
          const total = running(s, t); const totalBump = [1, 2, 3].some((k) => t >= T.seg[k] && t < T.seg[k] + 0.3) ? 1.06 : 1;
          return (
            <div key={s} style={{position: 'absolute', left: 70, top, width: 900, height: ROW_H, borderRadius: 28, zIndex: isWorst ? 4 : 6,
              background: bad ? '#1f1112' : good ? '#101a13' : C.panel, border: `3px solid ${bad ? C.red : good ? C.green : C.line}`,
              boxShadow: bad ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(229,56,59,.45)` : good ? '0 0 50px rgba(94,227,143,.3)' : 'none',
              opacity: (1 - out) * dim, transform: `translateX(${shake + (isWorst ? 70 * Math.sin(Math.PI * clamp((t - T.resort) / T.resortDur)) : 0)}px) translateY(${out * 120}px)`}}>
              <div style={{position: 'absolute', left: 30, top: 26, width: 56, height: 56, borderRadius: 16, background: '#2b2524', display: 'flex',
                alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 900}}>{rank}</div>
              <div style={{position: 'absolute', left: 106, top: 18, fontSize: 46, fontWeight: 900, letterSpacing: -1}}>{sp.name}</div>
              <div style={{position: 'absolute', left: 106, top: 76, fontSize: 28, fontWeight: 700, color: C.muted}}>quote {money(sp.seg[0])} · {sp.note}</div>
              <div style={{position: 'absolute', right: 32, top: 22, fontSize: 64, fontWeight: 900, fontVariantNumeric: 'tabular-nums',
                color: bad ? C.red : good ? C.green : C.white, transform: `scale(${totalBump})`, transformOrigin: '100% 50%'}}>{money(total)}</div>
              <div style={{position: 'absolute', left: 36, right: 36, top: TRACK_DY - 20, height: 40, borderRadius: 20, background: '#231f1e'}} />
              {isWorst && !sorted && t < 2.3 && (
                <div style={{position: 'absolute', right: 30, top: -26, fontSize: 30, fontWeight: 900, color: C.bg, background: C.green, padding: '6px 16px', borderRadius: 12}}>CHEAPEST ✓</div>
              )}
              {isWorst && t >= CONFIG.tag.at && t < 2.3 && (
                <div style={{position: 'absolute', left: 430, top: 108, zIndex: 30, fontSize: 46, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
                  borderRadius: 16, padding: '8px 22px', transform: `rotate(-4deg) scale(${backOut((t - CONFIG.tag.at) / 0.3)})`, boxShadow: '0 16px 50px rgba(0,0,0,.7)'}}>{CONFIG.tag.text}</div>
              )}
            </div>
          );
        })}
        {/* segment legend under the list during cost build-up */}
        {t >= T.seg[1] && t < T.payoff && !focus && (
          <div style={{position: 'absolute', left: 70, top: 1315, width: 900, display: 'flex', gap: 26, fontSize: 26, fontWeight: 800, zIndex: 20, opacity: 1 - out}}>
            {['product', 'shipping', 'duty', 'fees + payment'].map((l, k) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 10, color: '#cfc7c1', opacity: t >= T.seg[k] ? 1 : 0.25}}>
                <div style={{width: 22, height: 22, borderRadius: 6, background: CONFIG.segColors[k]}} />{l}</div>
            ))}
          </div>
        )}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Stack3D t={t} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 120, top: worstTop + ROW_H - 18, zIndex: 30, fontSize: 40, fontWeight: 900, background: C.red, padding: '12px 24px', borderRadius: 16,
            whiteSpace: 'nowrap', transform: `rotate(-3deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 540, width: 900, height: 700, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 50, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 3, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 190, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 10}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 56, fontWeight: 900, color: C.white, marginTop: 6}}>{CONFIG.payoff.name}</div>
            <div style={{fontSize: 36, fontWeight: 700, color: '#cfc7c1', marginTop: 20, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 1.0 && (
              <div style={{display: 'inline-block', marginTop: 26, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '12px 30px',
                fontSize: 32, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 1.0) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
