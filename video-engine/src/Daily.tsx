/**
 * DAILY VIDEO — 2026-12-12 · format B (maths breakdown) · Supplier Sourcing System.
 * Idea (example figures): a $3.90 supplier quote becomes $6.67 landed per unit:
 *   3.90 + 1.55 shipping + 0.64 duty + 0.39 QC/packing fees + 0.19 payment fee = 6.67 (+71%). Gap $2.77 × 500 units = $1,385 per order.
 * Timeline (s): 0 hook + quote card · 0.4 "+71%" stamp · 1.2 tag · 2.6 cost rows (3D bars) · 5.8 total · 7.0 punch-in gap × 500 panel
 *               · 8.6 debate bubble · 10.4 payoff (3D ring) · 11.4 chips · 12.6 end card · 15.0 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Bars3D, Drifters, PayoffRing, type Lane3D} from './components/Lanes3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['$3.90 quote.', '[$6.67] at your door.'],
  quote: {supplier: 'Supplier quote · MOQ 500', price: '$3.90', unit: 'per unit · FOB', stampAt: 0.4, stamp: '+71%'},
  hookTag: {at: 1.2, text: 'that’s before it ships'},
  sub: 'one unit, from quote to your door',
  steps: [
    {label: 'Supplier quote', v: 3.90, add: false}, {label: '+ Shipping', v: 1.55, add: true}, {label: '+ Import duty', v: 0.64, add: true},
    {label: '+ QC & packing fees', v: 0.39, add: true}, {label: '+ Payment fee', v: 0.19, add: true},
  ],
  total: {label: '= landed per unit', value: '$6.67'},
  multiply: {a: '+$2.77', b: '× 500 units', c: '= $1,385', note: 'per order you didn’t price in · example'},
  captions: [
    {at: 2.5, text: 'Add the [extras]'}, {at: 5.8, text: '[+71%] per unit'}, {at: 7.0, text: 'Now [× 500]'},
    {at: 8.6, text: '[Hot] take:'}, {at: 10.4, text: 'Your [real] cost'},
  ],
  debate: 'Comparing quotes, not\nlanded cost, is\n[beginner sourcing.]',
  payoff: {kicker: 'LANDED COST PER UNIT', value: '$6.67', formula: 'not the $3.90 on the quote', note: 'example · one unit'},
  flow: ['product', 'shipping', 'duty', 'fees', 'payment'],
  end: {line1: 'Price the unit', line2: 'at your door.', product: 'Supplier Sourcing System', pillSize: 36},
  t: {steps: 2.6, stepGap: 0.6, total: 5.8, mult: 7.0, debate: 8.6, payoff: 10.4, flow: 11.4, end: 12.6},
};
// --------------------------------------------------------

const ROW_TOP = 560; const ROW_H = 116; const ROW_GAP = 132; const TRACK_X = 106; const TRACK_W = 700;

/** Hook visual: a supplier quote card readable on frame 1; a red +71% stamp slams on, then the tag pops. */
const QuoteCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.quote; const on = t >= q.stampAt; const sl = backOut((t - q.stampAt) / 0.25);
  const tg = t >= CONFIG.hookTag.at ? backOut((t - CONFIG.hookTag.at) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 520, width: 860, height: 520, borderRadius: 40, background: '#1c1918', border: `4px solid ${on ? C.red : C.line}`,
        boxShadow: on ? '0 0 70px rgba(229,56,59,.3)' : '0 20px 40px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 44, top: 40, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 70, height: 70, borderRadius: 18, background: '#3a3433', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40}}>📦</div>
          <div><div style={{fontSize: 36, fontWeight: 800}}>{q.supplier}</div><div style={{fontSize: 28, fontWeight: 600, color: C.muted}}>new message · just now</div></div>
        </div>
        <div style={{position: 'absolute', left: 44, top: 170, fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1,
          textDecoration: on ? `line-through ${C.red} 10px` : 'none'}}>{q.price}</div>
        <div style={{position: 'absolute', left: 50, top: 360, fontSize: 36, fontWeight: 700, color: C.muted}}>{q.unit}</div>
        <div style={{position: 'absolute', left: 44, top: 430, display: 'flex', gap: 14}}>
          {['shipping?', 'duty?', 'fees?'].map((x, i) => (
            <div key={x} style={{fontSize: 30, fontWeight: 800, color: on ? C.red : C.muted, border: `3px solid ${on ? C.red : C.line}`, borderRadius: 999, padding: '6px 20px',
              opacity: on ? clamp((t - q.stampAt - 0.15 * i) / 0.15) : 0.5}}>{x}</div>))}
        </div>
        {on && <div style={{position: 'absolute', right: 40, top: 190, fontSize: 96, fontWeight: 900, color: C.red, border: `9px solid ${C.red}`, borderRadius: 20,
          padding: '0 24px', transform: `rotate(-12deg) scale(${0.5 + 0.5 * sl})`, background: 'rgba(10,9,9,.9)', whiteSpace: 'nowrap'}}>{q.stamp}</div>}
      </div>
      {t >= CONFIG.hookTag.at && (
        <div style={{position: 'absolute', left: 150, top: 1080, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{CONFIG.hookTag.text}</div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const multOn = t >= T.mult && t < T.debate + 0.2;
  const zoom = multOn && t < T.debate ? 1 + 0.06 * easeOut((t - T.mult) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const rowsOut = t >= T.mult ? easeOut((t - T.mult) / 0.35) : 0;
  const lanes3d: Lane3D[] = CONFIG.steps.map((s, i) => ({y: ROW_TOP + i * ROW_GAP + ROW_H - 26, fromX: TRACK_X, maxW: TRACK_W, value: s.v, scaleMax: 3.9,
    startS: T.steps + i * T.stepGap + 0.15, resultS: T.total, good: false}));
  const totalOn = t >= T.total;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={100} top={160} />
        <QuoteCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 460, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: (t >= 2.6 && t < T.mult ? clamp((t - 2.6) / 0.2) : 0)}}>{CONFIG.sub}</div>
        {t >= T.steps && rowsOut < 1 && CONFIG.steps.map((s, i) => {
          const st = T.steps + i * T.stepGap; if (t < st) return null;
          const inK = backOut((t - st) / 0.3); const p = easeOut((t - st - 0.15) / 0.6);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: ROW_TOP + i * ROW_GAP, width: 900, height: ROW_H, borderRadius: 24, zIndex: 5,
              background: C.panel, border: `3px solid ${totalOn ? '#3a2526' : C.line}`, opacity: (1 - rowsOut) * clamp((t - st) / 0.12),
              transform: `translateX(${(1 - inK) * 160 - rowsOut * 200}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 14, fontSize: 42, fontWeight: 900, letterSpacing: -1}}>{s.label}</div>
              <div style={{position: 'absolute', right: 36, top: 14, fontSize: 46, fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: totalOn && s.add ? C.red : C.white}}>
                {s.add ? '+' : ''}${(s.v * clamp(p)).toFixed(2)}</div>
              <div style={{position: 'absolute', left: 36, width: TRACK_W, bottom: 16, height: 22, borderRadius: 11, background: '#262120'}} />
            </div>
          );
        })}
        {totalOn && rowsOut < 1 && (
          <div style={{position: 'absolute', left: 70, top: ROW_TOP + 5 * ROW_GAP + 6, width: 900, height: 130, borderRadius: 26, zIndex: 30, background: C.red,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box',
            transform: `scale(${backOut((t - T.total) / 0.3)})`, opacity: 1 - rowsOut, boxShadow: '0 0 60px rgba(229,56,59,.45)'}}>
            <span style={{fontSize: 46, fontWeight: 800}}>{CONFIG.total.label}</span>
            <span style={{fontSize: 96, fontWeight: 900, letterSpacing: -3}}>{CONFIG.total.value}</span>
          </div>
        )}
        <Canvas3D zIndex={10} opacity={1 - rowsOut}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {multOn && (() => {
          const k = backOut((t - T.mult) / 0.35); const b2 = t >= T.mult + 0.5 ? backOut((t - T.mult - 0.5) / 0.3) : 0;
          return (
            <div style={{position: 'absolute', left: 70, top: 520, width: 900, height: 600, zIndex: 30, borderRadius: 36, background: C.panel, border: `4px solid ${C.line}`,
              textAlign: 'center', transform: `translateY(${(1 - k) * 300}px)`, opacity: clamp((t - T.mult) / 0.15)}}>
              <div style={{marginTop: 50, fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1}}>{CONFIG.multiply.a}</div>
                            <div style={{fontSize: 100, fontWeight: 900, letterSpacing: -3, lineHeight: 1, transform: `scale(${b2})`}}>{CONFIG.multiply.b}</div>
              {t >= T.mult + 0.9 && <div style={{marginTop: 18, fontSize: 120, fontWeight: 900, letterSpacing: -4, lineHeight: 1, color: C.red, transform: `scale(${backOut((t - T.mult - 0.9) / 0.3)})`}}>{CONFIG.multiply.c}</div>}
              <div style={{marginTop: 34, fontSize: 32, fontWeight: 700, color: C.muted, letterSpacing: 2}}>{CONFIG.multiply.note.toUpperCase()}</div>
            </div>
          );
        })()}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={720} fromS={T.payoff + 0.1} toS={T.end} r={300} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 480, width: 900, height: 640, borderRadius: 36, background: 'rgba(16,26,19,.8)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 3, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 200, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 20}}>{CONFIG.payoff.formula}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: C.muted, marginTop: 8, letterSpacing: 2}}>{CONFIG.payoff.note.toUpperCase()}</div>
            {t >= T.flow && (
              <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 44}}>
                {CONFIG.flow.map((f, i) => {
                  const p = backOut((t - T.flow - i * 0.2) / 0.3); if (t < T.flow + i * 0.2) return null;
                  return (<div key={i} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    {i > 0 && <span style={{fontSize: 36, fontWeight: 900, color: C.green}}>+</span>}
                    <div style={{background: '#101a13', border: `3px solid ${C.green}`, borderRadius: 999, padding: '10px 16px', fontSize: 26, fontWeight: 800,
                      color: C.green, whiteSpace: 'nowrap', transform: `scale(${p})`}}>{f}</div></div>);
                })}
              </div>
            )}
            {t >= T.flow + 0.6 && <div style={{marginTop: 26, fontSize: 36, fontWeight: 800, color: C.green, opacity: clamp((t - T.flow - 0.6) / 0.2)}}>5 costs, every supplier, side by side</div>}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
