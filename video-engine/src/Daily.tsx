/**
 * DAILY VIDEO — 2026-12-05 · format A (three rows) · Store Profit OS (what-if: holiday discount).
 * Idea (example figures): $39.99 product, $12.70 product+shipping, fees/refunds 6.65% of price, $0.50 other, $14.00 ads per order.
 *   Full price keeps $10.13/order · 30% off ($27.99) = −$1.07 ✗ · 20% off ($31.99) = $2.66 ✗ (381 orders to match 100) · 10% off ($35.99) = $6.40 ✓ (159 orders).
 * Timeline (s): 0 hook + price tag · 0.35 red "20% OFF" stamp · 1.2 "profit/order: $?.??" tag · 2.6 lanes · 2.9 profit bars shrink (3D)
 *               · 5.3 verdicts · 6.8 punch-in on 20% + badge · 8.2 debate bubble · 10.4 payoff (3D ring) · 12.6 end card · 15.0 end.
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
const FULL = 10.13;
const CONFIG = {
  showExampleLabel: true,
  hook: ['Store owners', 'planning a', '[20% off] sale:'],
  quote: {slashAt: 0.1, tagAt: 1.2, tag: 'profit per order: $?.??'},
  sub: '$39.99 product · same $14 ad cost per order',
  rows: [
    {label: '30% OFF · $27.99', value: -1.07, result: '✗ −$1.07', good: false, tag: 'loses money on every order'},
    {label: '20% OFF · $31.99', value: 2.66, result: '✗ $2.66', good: false, tag: '381 orders to match 100 at full price'},
    {label: '10% OFF · $35.99', value: 6.40, result: '✓ $6.40', good: true, tag: '159 orders to match 100 at full price'},
  ],
  trackNote: `profit per order · was $${FULL.toFixed(2)}`,
  focusRow: 1, badge: 'NEEDS 3.8× THE ORDERS',
  captions: [
    {at: 2.5, text: 'Same [product]'}, {at: 5.3, text: 'Two [traps]'}, {at: 6.8, text: 'Look at [20%]'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.4, text: 'Run the [what-if]'},
  ],
  debate: '20% off isn’t generous.\nIt’s [74% of your profit.]',
  payoff: {kicker: 'IF YOU DISCOUNT · EXAMPLE', value: '10% OFF', formula: 'keeps $6.40 an order (20% off: $2.66)\n159 orders to match 100 at full price', note: 'example · Store Profit OS what-if'},
  end: {line1: 'Price the sale', line2: 'before you post it.', product: 'Store Profit OS', pillSize: 46},
  t: {bars: 2.9, barGap: 0.7, results: 5.3, resultGap: 0.35, focus: 6.8, debate: 8.2, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const TOP = [640, 900, 1160]; const LANE_H = 220; const TRACK_X = 106; const TRACK_W = 828;
const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];
const money = (v: number) => `${v < 0 ? '−' : ''}$${Math.abs(v).toFixed(2)}`;

/** Real 3D profit bars: start full width ($10.13) and shrink to each discount's profit per order. */
const ShrinkBars3D: React.FC<{t: number}> = ({t}) => (<>
  {CONFIG.rows.map((r, i) => {
    const st = CONFIG.t.bars + i * CONFIG.t.barGap, rt = CONFIG.t.results + i * CONFIG.t.resultGap;
    if (t < 2.75 + i * 0.1) return null;
    const p = easeOut((t - st) / 0.8); const v = FULL + (r.value - FULL) * p;
    const w = Math.max(14, (Math.max(v, 0) / FULL) * TRACK_W);
    const done = t >= rt; const color = done ? (r.good ? C.green : C.red) : C.white;
    const pop = done ? 1 + 0.3 * (1 - clamp((t - rt) / 0.4)) : 1;
    const [x, y] = px(TRACK_X + w / 2, TOP[i] + LANE_H - 44);
    return (<mesh key={i} position={[x, y, 30]} rotation={[-0.4, 0.12 * Math.sin(t * 1.3 + i), 0]} scale={[1, pop, pop]}>
      <boxGeometry args={[w, 30, 24]} />
      <meshStandardMaterial color={color} emissive={done ? color : '#000000'} emissiveIntensity={done ? 0.25 : 0} metalness={0.3} roughness={0.3} />
    </mesh>);
  })}
</>);

/** Hook visual: a product price tag readable from frame 1; red "20% OFF" stamp slams on, then the "profit per order: $?.??" tag pops. */
const PriceCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.quote; const sl = backOut((t - q.slashAt - 0.25) / 0.25); const tg = t >= q.tagAt ? backOut((t - q.tagAt) / 0.3) : 0;
  const on = t >= q.slashAt + 0.25;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 600, width: 860, height: 500, borderRadius: 40, background: '#1c1918', border: `4px solid ${on ? C.red : C.line}`,
        boxShadow: on ? '0 0 70px rgba(229,56,59,.35)' : '0 20px 40px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 44, top: 36, fontSize: 32, fontWeight: 800, letterSpacing: 3, color: C.muted}}>HOLIDAY SALE · SITEWIDE</div>
        <div style={{position: 'absolute', left: 44, top: 100, width: 150, height: 150, borderRadius: 30, background: `linear-gradient(135deg, #3a3433, #5c5552)`}} />
        <div style={{position: 'absolute', left: 230, top: 104, fontSize: 52, fontWeight: 900, letterSpacing: -1}}>Your best seller</div>
        <div style={{position: 'absolute', left: 230, top: 170, fontSize: 34, fontWeight: 700, color: C.muted}}>was keeping $10.13 an order</div>
        <div style={{position: 'absolute', left: 44, top: 290, fontSize: 120, fontWeight: 900, letterSpacing: -4, color: on ? C.muted : C.white, lineHeight: 1}}>
          <span style={{position: 'relative', display: 'inline-block'}}>
          $39.99
          {on && <div style={{position: 'absolute', left: -6, right: -6, top: '52%', height: 12, background: C.red, borderRadius: 6, transformOrigin: '0 50%', transform: `scaleX(${clamp((t - q.slashAt - 0.25) / 0.2)})`}} />}</span>
        </div>
        {on && <div style={{position: 'absolute', left: 470, top: 290, fontSize: 120, fontWeight: 900, letterSpacing: -4, color: C.red, lineHeight: 1, opacity: clamp((t - 0.45) / 0.15)}}>$31.99</div>}
        {on && <div style={{position: 'absolute', right: 26, top: 22, fontSize: 54, fontWeight: 900, color: C.red, border: `6px solid ${C.red}`, borderRadius: 16,
          padding: '8px 20px', transform: `rotate(7deg) scale(${0.6 + 0.4 * sl})`, background: 'rgba(10,9,9,.88)', letterSpacing: 2}}>20% OFF</div>}
      </div>
      {t >= q.tagAt && (
        <div style={{position: 'absolute', left: 220, top: 1060, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(-5deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{q.tag}</div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : (t < 2.5 ? 1 + 0.05 * easeOut((t - CONFIG.quote.slashAt - 0.25) / 0.4) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const lanesIn = t >= 2.6;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 900px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={100} />
        <PriceCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 470, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: t >= 2.6 && t < T.results ? clamp((t - 2.6) / 0.2) : 0}}>{CONFIG.sub}</div>
        {lanesIn && CONFIG.rows.map((r, i) => {
          const inK = backOut((t - 2.6 - i * 0.1) / 0.35);
          const st = T.bars + i * T.barGap, rt = T.results + i * T.resultGap, p = easeOut((t - st) / 0.8), done = t >= rt;
          const shake = done && !r.good ? Math.sin((t - rt) * 60) * 10 * (1 - clamp((t - rt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.focusRow ? 0.35 : 1;
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: LANE_H, borderRadius: 28, zIndex: 5,
              background: done ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${done ? (r.good ? C.green : C.red) : C.line}`,
              boxShadow: done && r.good ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.45)` : 'none',
              opacity: (1 - out) * dim * clamp((t - 2.6 - i * 0.1) / 0.15), transform: `translateX(${shake + (1 - inK) * 160}px) translateY(${out * 120}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 30, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 36, top: 26, fontSize: 52, fontWeight: 800, fontVariantNumeric: 'tabular-nums',
                color: done ? (r.good ? C.green : C.red) : C.white}}>{t < st ? money(FULL) : done ? r.result : money(FULL + (r.value - FULL) * p)}</div>
              <div style={{position: 'absolute', left: 36, top: 100, fontSize: 32, fontWeight: 700, color: done ? '#cfc7c1' : C.muted}}>{done ? r.tag : CONFIG.trackNote}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <ShrinkBars3D t={t} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 160, top: 828, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.red, padding: '14px 26px', borderRadius: 16,
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -5, color: C.green, lineHeight: 1, marginTop: 10, fontVariantNumeric: 'tabular-nums'}}>
              {CONFIG.payoff.value}</div>
            <div style={{fontSize: 36, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 1.0 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 40, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 1.0) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
