/**
 * DAILY VIDEO — 2026-12-18 · format B (maths breakdown) · Ecom Command Center.
 * Idea (example figures): monthly fixed costs $39 Shopify + $210 apps + $60 email/tools + $400 part-time VA = $709.
 *   Profit per order after ads = $10.13 (Store Profit OS example). $709 ÷ $10.13 = 69.99 → order #70 is the first real profit.
 *   Drop $110 of unused apps → $599 ÷ $10.13 = 59.1 → order #60.
 * Timeline (s): 0 hook + order card · 0.4 stamp · 1.2 tag · 2.6 cost rows (3D bars) · 5.2 total · 6.2 punch-in divide panel
 *               · 8.6 debate bubble · 10.3 payoff (3D ring) · 11.3 comparison chip · 12.6 end card · 15.0 end.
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
  hook: ['Order [#70] is your', 'first real profit.'],
  card: {title: 'This month’s orders', sub: 'your store · example', value: '#70', target: 'orders #1–69 pay the bills', stampAt: 0.4, stamp: 'BREAK-EVEN'},
  hookTag: {at: 1.2, text: 'here’s the maths'},
  sub: 'monthly fixed costs (example store)',
  steps: [
    {label: 'Shopify plan', v: 39, sign: '−', good: false}, {label: 'App stack', v: 210, sign: '−', good: false},
    {label: 'Email + tools', v: 60, sign: '−', good: false}, {label: 'Part-time VA', v: 400, sign: '−', good: false},
  ],
  total: {label: '= fixed costs / month', value: '$709'},
  addon: {title: 'Divide by profit per order', rows: [
    {l: 'Fixed costs / month', v: '$709', c: 'r'}, {l: 'Profit per order (after ads)', v: '÷ $10.13', c: 'g'}, {l: '= orders to cover it', v: '69.99', c: 'w'},
  ], result: '70', note: 'orders before you earn $1'},
  captions: [
    {at: 2.5, text: 'Fixed costs. [Example.]'}, {at: 5.2, text: '[$709] a month'}, {at: 6.2, text: 'Divide by [profit]'},
    {at: 8.6, text: '[Hot] take:'}, {at: 10.3, text: 'Your [number]'},
  ],
  debate: 'Your first 69 orders\neach month [pay your\nbills. Not you.]',
  payoff: {kicker: 'MONTHLY BREAK-EVEN', value: '#70', formula: 'the order where profit starts', note: 'example · $709 ÷ $10.13 per order'},
  compare: 'drop $110 of unused apps → order #60',
  end: {line1: 'Know your number', line2: 'before you scale.', product: 'Ecom Command Center', pillSize: 40},
  t: {steps: 2.6, stepGap: 0.5, total: 5.2, addon: 6.2, debate: 8.6, payoff: 10.3, compare: 11.3, end: 12.6},
};
// --------------------------------------------------------

const ROW_TOP = 540; const ROW_H = 112; const ROW_GAP = 128; const TRACK_X = 106; const TRACK_W = 700;

/** Hook visual: an ads-dashboard card readable on frame 1; a red stamp slams on, then the tag pops. */
const OrderCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.card; const on = t >= q.stampAt; const sl = backOut((t - q.stampAt) / 0.25);
  const tg = t >= CONFIG.hookTag.at ? backOut((t - CONFIG.hookTag.at) / 0.3) : 0;
  const arrow = on ? easeOut((t - q.stampAt) / 0.5) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 520, width: 860, height: 520, borderRadius: 40, background: '#1c1918', border: `4px solid ${on ? C.green : C.line}`,
        boxShadow: on ? '0 0 70px rgba(94,227,143,.3)' : '0 20px 40px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 44, top: 40, display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 70, height: 70, borderRadius: 18, background: C.green, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, fontWeight: 900}}>✓</div>
          <div><div style={{fontSize: 36, fontWeight: 800}}>{q.title}</div><div style={{fontSize: 28, fontWeight: 600, color: C.muted}}>{q.sub}</div></div>
        </div>
        <div style={{position: 'absolute', left: 44, top: 170, fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1}}>{q.value}</div>
        <div style={{position: 'absolute', left: 50, top: 370, fontSize: 44, fontWeight: 800, color: on ? C.red : C.muted, display: 'flex', alignItems: 'center', gap: 14}}>
          <span style={{display: 'inline-block', transform: `scale(${1 + arrow * 0.2})`}}>●</span>{q.target}</div>
        {on && <div style={{position: 'absolute', right: 30, top: 200, fontSize: 56, fontWeight: 900, color: C.green, border: `8px solid ${C.green}`, borderRadius: 20,
          padding: '0 22px', transform: `rotate(-12deg) scale(${0.5 + 0.5 * sl})`, background: 'rgba(10,9,9,.9)', whiteSpace: 'nowrap'}}>{q.stamp}</div>}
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
  const addOn = t >= T.addon && t < T.debate + 0.2;
  const zoom = addOn && t < T.debate ? 1 + 0.06 * easeOut((t - T.addon) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const rowsOut = t >= T.addon ? easeOut((t - T.addon) / 0.35) : 0;
  const lanes3d: Lane3D[] = CONFIG.steps.map((s, i) => ({y: ROW_TOP + i * ROW_GAP + ROW_H - 24, fromX: TRACK_X, maxW: TRACK_W, value: s.v, scaleMax: 420,
    startS: T.steps + i * T.stepGap + 0.15, resultS: T.total, good: s.good}));
  const totalOn = t >= T.total;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={112} top={160} />
        <OrderCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 450, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: (t >= 2.6 && t < T.addon ? clamp((t - 2.6) / 0.2) : 0)}}>{CONFIG.sub}</div>
        {t >= T.steps && rowsOut < 1 && CONFIG.steps.map((s, i) => {
          const st = T.steps + i * T.stepGap; if (t < st) return null;
          const inK = backOut((t - st) / 0.3); const p = easeOut((t - st - 0.15) / 0.6);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: ROW_TOP + i * ROW_GAP, width: 900, height: ROW_H, borderRadius: 24, zIndex: 5,
              background: C.panel, border: `3px solid ${totalOn ? (s.good ? '#25402e' : '#3a2526') : C.line}`, opacity: (1 - rowsOut) * clamp((t - st) / 0.12),
              transform: `translateX(${(1 - inK) * 160 - rowsOut * 200}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 12, fontSize: 42, fontWeight: 900, letterSpacing: -1}}>{s.label}</div>
              <div style={{position: 'absolute', right: 36, top: 12, fontSize: 46, fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: s.good ? C.green : (totalOn ? C.red : C.white)}}>
                {s.sign}${Math.round(s.v * clamp(p))}</div>
              <div style={{position: 'absolute', left: 36, width: TRACK_W, bottom: 14, height: 22, borderRadius: 11, background: '#262120'}} />
            </div>
          );
        })}
        {totalOn && rowsOut < 1 && (
          <div style={{position: 'absolute', left: 70, top: ROW_TOP + 4 * ROW_GAP + 10, width: 900, height: 130, borderRadius: 26, zIndex: 30, background: C.white, color: C.bg,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box',
            transform: `scale(${backOut((t - T.total) / 0.3)})`, opacity: 1 - rowsOut, boxShadow: '0 0 60px rgba(239,232,226,.25)'}}>
            <span style={{fontSize: 46, fontWeight: 800}}>{CONFIG.total.label}</span>
            <span style={{fontSize: 96, fontWeight: 900, letterSpacing: -3}}>{CONFIG.total.value}</span>
          </div>
        )}
        <Canvas3D zIndex={10} opacity={1 - rowsOut}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {addOn && (() => {
          const k = backOut((t - T.addon) / 0.35); const a = CONFIG.addon; const resAt = T.addon + 0.4 + a.rows.length * 0.25;
          return (
            <div style={{position: 'absolute', left: 70, top: 470, width: 900, height: 640, zIndex: 30, borderRadius: 36, background: C.panel, border: `4px solid ${t >= resAt ? C.green : C.line}`,
              transform: `translateY(${(1 - k) * 300}px)`, opacity: clamp((t - T.addon) / 0.15), boxSizing: 'border-box', padding: '40px 44px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>
                <span style={{background: C.green, color: C.bg, borderRadius: 14, padding: '2px 16px'}}>÷</span>{a.title}</div>
              {a.rows.map((r, i) => {
                const st = T.addon + 0.4 + i * 0.25; if (t < st) return null;
                return (<div key={i} style={{display: 'flex', justifyContent: 'space-between', marginTop: 22, fontSize: 46, fontWeight: 800,
                  transform: `translateX(${(1 - backOut((t - st) / 0.25)) * 120}px)`, opacity: clamp((t - st) / 0.12)}}>
                  <span style={{color: '#cfc7c1'}}>{r.l}</span>
                  <span style={{color: r.c === 'r' ? C.red : r.c === 'g' ? C.green : C.white, fontVariantNumeric: 'tabular-nums'}}>{r.v}</span></div>);
              })}
              {t >= resAt && (<div style={{marginTop: 30, borderTop: `3px solid ${C.line}`, paddingTop: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                transform: `scale(${backOut((t - resAt) / 0.3)})`}}>
                <span style={{fontSize: 38, fontWeight: 800, color: C.green, paddingLeft: 6}}>{a.note}</span>
                <span style={{fontSize: 130, fontWeight: 900, letterSpacing: -4, color: C.green, paddingRight: 10}}>{a.result}</span></div>)}
            </div>
          );
        })()}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={1}><PayoffRing cx={540} cy={760} fromS={T.payoff + 0.1} toS={T.end} r={430} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 480, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.94)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 40, fontWeight: 800, letterSpacing: 3, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 210, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 42, fontWeight: 700, color: '#cfc7c1', marginTop: 20}}>{CONFIG.payoff.formula}</div>
            <div style={{fontSize: 30, fontWeight: 700, color: C.muted, marginTop: 8, letterSpacing: 2}}>{CONFIG.payoff.note.toUpperCase()}</div>
            {t >= T.compare && (
              <div style={{display: 'inline-block', marginTop: 40, background: '#1f1112', border: `3px solid ${C.red}`, borderRadius: 999, padding: '16px 30px',
                fontSize: 34, fontWeight: 800, color: C.white, whiteSpace: 'nowrap', transform: `scale(${backOut((t - T.compare) / 0.3)})`}}>{CONFIG.compare}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
