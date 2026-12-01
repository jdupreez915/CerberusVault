/**
 * DAILY VIDEO — 2026-12-01 · format C (product demo) · Ecom Command Center — the ad budget simulator (Store Profit OS inside the bundle).
 * Idea (example figures): $39.99 sale leaves $24.13 before ads. ROAS falls as daily budget grows:
 *   $50 @2.6 → +$28/day · $100 @2.25 → +$36 · $150 @2.1 → +$40 (peak) · $200 @1.9 → +$29 · $300 @1.7 → +$8.
 * Timeline (s): 0 hook + sim card at $300 · 0.9 slider snaps to $150, profit flips green · 2.5 chart panel, slider sweeps,
 *               3D columns grow · 6.2 "then drops" recolour · 6.6 ROAS badge + punch-in · 8.4 debate · 10.4 payoff (3D ring) · 12.6 end · 15.0.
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
  hook: ['[$150] a day', 'beats $300', 'a day.'],
  cols: [
    {budget: '$50', roas: '2.6', profit: 28},
    {budget: '$100', roas: '2.25', profit: 36},
    {budget: '$150', roas: '2.1', profit: 40},
    {budget: '$200', roas: '1.9', profit: 29},
    {budget: '$300', roas: '1.7', profit: 8},
  ],
  peak: 2,
  captions: [
    {at: 2.5, text: 'Same store. [5 budgets]'}, {at: 4.6, text: 'Profit [climbs]…'}, {at: 6.2, text: '…then [drops]'},
    {at: 8.4, text: '[Hot] take:'}, {at: 10.4, text: 'Find your [peak]'},
  ],
  debate: 'Doubling your ad budget\nrarely [doubles your profit.]',
  end: {line1: 'Scale to the peak,', line2: 'not the max.', product: 'Ecom Command Center', pillSize: 42},
  t: {panel: 2.5, sweep0: 2.9, sweep1: 6.0, drop: 6.2, badge: 6.6, debate: 8.4, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const ZERO_Y = 1075, PX_PER = 11, COL_X = [190, 355, 520, 685, 850], COL_W = 104;
const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];
const sliderX = (t: number) => {
  const p = clamp((t - CONFIG.t.sweep0) / (CONFIG.t.sweep1 - CONFIG.t.sweep0));
  const f = p * 4; const i = Math.min(3, Math.floor(f)); const k = easeOut((f - i) / 0.7);
  return COL_X[i] + (COL_X[i + 1] - COL_X[i]) * k;
};
const colStart = (i: number) => CONFIG.t.sweep0 + (i * (CONFIG.t.sweep1 - CONFIG.t.sweep0)) / 4 + 0.15;
const colColor = (i: number, t: number) => {
  if (t < CONFIG.t.drop) return C.white;
  if (i === CONFIG.peak) return C.green;
  return i > CONFIG.peak ? C.red : '#8d8480';
};

/** Real 3D columns, one per budget level, standing on the HTML zero line. */
const Columns3D: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  return (<>{CONFIG.cols.map((c, i) => {
    const p = easeOut((t - colStart(i)) / 0.6); if (p <= 0) return null;
    const h = Math.max(2, c.profit * PX_PER * p); const col = colColor(i, t);
    const pop = t >= CONFIG.t.drop ? 1 + 0.18 * (1 - clamp((t - CONFIG.t.drop - i * 0.06) / 0.4)) : 1;
    const [x, y] = px(COL_X[i], ZERO_Y - h / 2);
    return (<mesh key={i} position={[x, y, 0]} rotation={[0.22, -0.55 + 0.08 * Math.sin(t * 1.4 + i), 0]} scale={[pop, 1, pop]}>
      <boxGeometry args={[COL_W * 0.78, h, COL_W * 0.78]} />
      <meshStandardMaterial color={col} emissive={col} emissiveIntensity={t >= CONFIG.t.drop ? 0.22 : 0.05} metalness={0.35} roughness={0.3} />
    </mesh>);
  })}</>);
};

/** Hook visual, readable on frame 1: the sim at $300/day; at 0.9 s the slider snaps to $150 and profit flips green. */
const SimCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.15) / 0.3); if (out >= 1) return null;
  const snap = easeOut((t - 0.9) / 0.35); const hit = t >= 0.9;
  const hx = 780 - (780 - 390) * snap; // handle x inside card
  return (
    <div style={{position: 'absolute', left: 70, top: 640, width: 900, zIndex: 20, opacity: 1 - out, transform: `translateY(${out * 40}px) scale(${hit && t < 1.4 ? 1 + 0.04 * (1 - clamp((t - 0.9) / 0.5)) : 1})`}}>
      <div style={{borderRadius: 32, background: C.panel, border: `3px solid ${hit ? C.green : C.line}`, padding: '34px 40px 40px'}}>
        <div style={{fontSize: 30, fontWeight: 800, letterSpacing: 3, color: C.muted}}>AD BUDGET SIM</div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 14}}>
          <div style={{fontSize: 46, fontWeight: 800}}>Daily ad budget</div>
          <div style={{fontSize: 76, fontWeight: 900, letterSpacing: -2, fontVariantNumeric: 'tabular-nums'}}>{hit && snap > 0.5 ? '$150' : '$300'}</div>
        </div>
        <div style={{position: 'relative', height: 60, marginTop: 10}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 24, height: 12, borderRadius: 6, background: C.line}} />
          <div style={{position: 'absolute', left: 0, width: hx, top: 24, height: 12, borderRadius: 6, background: hit ? C.green : C.white}} />
          <div style={{position: 'absolute', left: hx - 30, top: 0, width: 60, height: 60, borderRadius: '50%', background: C.white, boxShadow: '0 4px 20px rgba(0,0,0,.6)'}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 26}}>
          <div style={{fontSize: 46, fontWeight: 800}}>Profit per day</div>
          <div style={{fontSize: 110, fontWeight: 900, letterSpacing: -4, color: hit && snap > 0.5 ? C.green : C.red, fontVariantNumeric: 'tabular-nums',
            transform: `scale(${hit && snap > 0.5 ? 1 + 0.15 * (1 - clamp((t - 1.1) / 0.3)) : 1})`, transformOrigin: '100% 50%'}}>{hit && snap > 0.5 ? '+$40' : '+$8'}</div>
        </div>
      </div>
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const zoom = t >= T.badge && t < T.debate ? 1 + 0.07 * easeOut((t - T.badge) / 0.35) : (t >= T.drop && t < T.badge ? 1 + 0.03 * easeOut((t - T.drop) / 0.3) : 1);
  const panelIn = backOut((t - T.panel) / 0.35);
  const panelOut = t >= T.payoff ? easeOut((t - T.payoff) / 0.3) : 0;
  const showPanel = t >= T.panel && panelOut < 1;
  const sx = sliderX(t);
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '780px 900px'}}>
        <Canvas3D zIndex={1}><Drifters /></Canvas3D>
        <ExampleLabel dim={t >= T.debate && t < T.payoff} />
        <Hook lines={CONFIG.hook} />
        <SimCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {showPanel && (
          <div style={{position: 'absolute', left: 70, top: 440, width: 900, height: 830, borderRadius: 32, background: C.panel, border: `3px solid ${C.line}`, zIndex: 5,
            opacity: clamp((t - T.panel) / 0.15) * (1 - panelOut), transform: `translateX(${(1 - panelIn) * 300}px)`}}>
            {t < T.badge ? (
              <div style={{position: 'absolute', left: 36, top: 26, fontSize: 30, fontWeight: 800, letterSpacing: 3, color: C.muted}}>PROFIT PER DAY · BY AD BUDGET</div>
            ) : (
              <div style={{position: 'absolute', left: 30, top: 16, fontSize: 38, fontWeight: 900, color: C.white, background: C.red, padding: '8px 22px', borderRadius: 14,
                transform: `scale(${backOut((t - T.badge) / 0.3)}) rotate(-2deg)`, transformOrigin: '0 50%'}}>▼ ROAS drops as budget grows</div>
            )}
          </div>
        )}
        {showPanel && (
          <div style={{position: 'absolute', inset: 0, zIndex: 12, opacity: 1 - panelOut, transform: `translateX(${(1 - panelIn) * 300}px)`}}>
            <div style={{position: 'absolute', left: 110, width: 820, top: ZERO_Y, height: 4, background: C.line}} />
            {CONFIG.cols.map((c, i) => {
              const s = colStart(i); const on = t >= s; const p = easeOut((t - s) / 0.6);
              const col = colColor(i, t);
              return (<div key={i}>
                {on && <div style={{position: 'absolute', left: COL_X[i] - 80, width: 160, top: ZERO_Y - c.profit * PX_PER * p - 92, textAlign: 'center', fontSize: 50, fontWeight: 900,
                  color: t >= T.drop ? col : C.white, opacity: clamp((t - s) / 0.15), fontVariantNumeric: 'tabular-nums'}}>+${Math.round(c.profit * p)}</div>}
                <div style={{position: 'absolute', left: COL_X[i] - 80, width: 160, top: ZERO_Y + 18, textAlign: 'center', fontSize: 44, fontWeight: 900,
                  color: Math.abs(sx - COL_X[i]) < 40 && t < T.sweep1 + 0.3 ? C.red : C.white}}>{c.budget}</div>
                <div style={{position: 'absolute', left: COL_X[i] - 80, width: 160, top: ZERO_Y + 72, textAlign: 'center', fontSize: 26, fontWeight: 700, color: C.muted}}>ROAS {c.roas}</div>
              </div>);
            })}
            {/* slider under the chart */}
            <div style={{position: 'absolute', left: COL_X[0], width: COL_X[4] - COL_X[0], top: 1220, height: 10, borderRadius: 5, background: C.line}} />
            <div style={{position: 'absolute', left: COL_X[0], width: sx - COL_X[0], top: 1220, height: 10, borderRadius: 5, background: C.white}} />
            <div style={{position: 'absolute', left: sx - 24, top: 1201, width: 48, height: 48, borderRadius: '50%', background: C.white, boxShadow: '0 4px 18px rgba(0,0,0,.6)'}} />
          </div>
        )}
        {showPanel && <Canvas3D zIndex={10} opacity={1 - panelOut}><Columns3D /></Canvas3D>}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={760} fromS={T.payoff + 0.1} toS={T.end} r={300} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 440, width: 900, height: 780, borderRadius: 36, background: 'rgba(16,26,19,.88)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 44, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 36, fontWeight: 800, letterSpacing: 4, color: C.green}}>SWEET SPOT · EXAMPLE</div>
            <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -7, lineHeight: 1.05, marginTop: 20, textShadow: '0 0 40px rgba(94,227,143,.4)'}}>$150<span style={{fontSize: 70, letterSpacing: -2}}>/day</span></div>
            <div style={{fontSize: 64, fontWeight: 900, color: C.green, marginTop: 6}}>+$40 profit a day</div>
            {t >= T.payoff + 0.8 && <div style={{display: 'inline-block', marginTop: 40, fontSize: 46, fontWeight: 900, background: C.white, color: C.bg, padding: '14px 28px', borderRadius: 16,
              transform: `rotate(-3deg) scale(${backOut((t - T.payoff - 0.8) / 0.25)})`}}>$300/day → only +$8</div>}
            {t >= T.payoff + 1.4 && <div style={{marginTop: 40, fontSize: 34, fontWeight: 800, color: '#cfc7c1', opacity: clamp((t - T.payoff - 1.4) / 0.2)}}>Ad budget sim · Store Profit OS</div>}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
