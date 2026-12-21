/**
 * DAILY VIDEO — 2026-12-21 · format B (maths breakdown) · Ecom Operating System (stock tab).
 * Idea (example figures): leftover Q4 stock priced in cash. Lamps 120 × $8.50 = $1,020 · mugs 90 × $6.00 = $540 · cases 160 × $3.00 = $480
 *   = $2,040 on the shelf. Then days of cover (units ÷ daily sales): lamps 60 d · mugs 180 d (dead stock) · cases 53 d → skip the mug reorder.
 * Trend borrowed: frame-1 "50 HOODIES. How many of each size?" object-count + animated grid (@thenynes.co, 345x) and the step-by-step
 *   margin breakdown bars (@bryanwbowman, 57x) — vidIQ IG/TikTok outliers, last 30 days.
 * Timeline (s): 0 hook + 3D carton stack · 0.3 sticker · 1.2 tag · 2.6 rows · 2.8/3.4/4.0 values + 3D bars · 4.6 total · 5.4 flip to days of cover
 *               · 6.9 punch-in on mugs + DEAD STOCK stamp · 8.4 debate bubble · 10.6 payoff (3D ring) · 12.5 end card · 15.0 end.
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

import {Crates3D} from './components/Crates3D';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['[$2,040] is', 'sitting on', 'your shelf.'],
  shelf: {stickerAt: 0.3, sticker: '370 UNITS · UNSOLD', tagAt: 1.2, tag: '“it’ll sell in January” 🤞'},
  sub: 'leftover stock after Q4 · priced in cash',
  rows: [
    {label: 'Desk lamps', math: '120 × $8.50', cash: 1020, rate: 'sells 2 a day', days: 60},
    {label: 'Mugs', math: '90 × $6.00', cash: 540, rate: 'sells 0.5 a day', days: 180},
    {label: 'Phone cases', math: '160 × $3.00', cash: 480, rate: 'sells 3 a day', days: 53},
  ],
  total: '= $2,040 tied up',
  deadRow: 1, deadDays: 90, badge: 'DEAD STOCK · 180 DAYS',
  captions: [
    {at: 2.5, text: '[3] products'}, {at: 4.6, text: 'Add it [up]'}, {at: 5.4, text: '[Days] of cover'},
    {at: 6.9, text: 'One is [dead]'}, {at: 8.4, text: '[Hot] take:'}, {at: 10.6, text: 'Skip the [reorder]'},
  ],
  debate: 'Unsold stock isn’t\nan asset.\n[It’s frozen cash.]',
  payoff: {kicker: 'MUGS · DAYS OF COVER', value: '180 days', formula: '90 mugs ÷ 0.5 sold a day\n$540 frozen until June', note: 'don’t reorder the mug · example'},
  end: {line1: 'Count days of cover,', line2: 'then reorder.', product: 'Ecom Operating System', pillSize: 40},
  t: {rows: 2.6, vals: 2.8, valGap: 0.6, total: 4.6, days: 5.4, judge: 6.4, focus: 6.9, debate: 8.4, payoff: 10.6, end: 12.5},
};
// --------------------------------------------------------

const TOP = [600, 820, 1040]; const ROW_H = 196; const TRACK_X = 106; const TRACK_W = 828;
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

/** Hook visual: a shelf of 3D cartons is on screen from frame 1 (the 3D layer); HTML shelf line + sticker + tag on top. */
const Shelf: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const s = CONFIG.shelf; const st = backOut((t - s.stickerAt) / 0.25); const tg = t >= s.tagAt ? backOut((t - s.tagAt) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      {[0, 1, 2, 3].map((r) => <div key={r} style={{position: 'absolute', left: 120, width: 840, top: 650 + r * 126, height: 10, borderRadius: 5, background: '#3a3433'}} />)}
      {t >= s.stickerAt && <div style={{position: 'absolute', left: 120, top: 1080, fontSize: 52, fontWeight: 900, color: C.white, background: C.red, borderRadius: 16,
        padding: '10px 24px', transform: `rotate(-3deg) scale(${0.5 + 0.5 * st})`, boxShadow: '0 0 60px rgba(229,56,59,.5)', whiteSpace: 'nowrap', zIndex: 30}}>{s.sticker}</div>}
      {t >= s.tagAt && <div style={{position: 'absolute', left: 200, top: 1210, fontSize: 54, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
        borderRadius: 20, padding: '12px 30px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)', zIndex: 30}}>{s.tag}</div>}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate; const daysMode = t >= T.days; const judged = t >= T.judge;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : (t < 2.5 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const rowsIn = t >= T.rows;
  const cashLanes: Lane3D[] = CONFIG.rows.map((r, i) => ({y: TOP[i] + ROW_H - 40, fromX: TRACK_X, maxW: TRACK_W, value: r.cash, scaleMax: 1100,
    startS: T.vals + i * T.valGap, resultS: 99, good: true}));
  const dayLanes: Lane3D[] = CONFIG.rows.map((r, i) => ({y: TOP[i] + ROW_H - 40, fromX: TRACK_X, maxW: TRACK_W, value: r.days, scaleMax: 190,
    startS: T.days + 0.1 + i * 0.12, resultS: T.judge + i * 0.15, good: r.days <= CONFIG.deadDays}));
  const lanes = (daysMode ? dayLanes : cashLanes).filter((l) => t >= l.startS);
  const totalK = t >= T.total ? backOut((t - T.total) / 0.3) : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 900px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={112} top={130} />
        <Shelf t={t} />
        {t < 2.6 && <Canvas3D zIndex={15}><Crates3D cx={540} top={540} cols={6} rows={4} size={104} gap={22} outS={2.2} /></Canvas3D>}
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 470, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: t >= T.rows && t < T.focus ? clamp((t - T.rows) / 0.2) : 0}}>{daysMode ? 'days of cover = units ÷ sold per day' : CONFIG.sub}</div>
        {rowsIn && CONFIG.rows.map((r, i) => {
          const inK = backOut((t - T.rows - i * 0.1) / 0.35); const vt = T.vals + i * T.valGap; const vp = easeOut((t - vt) / 0.5);
          const flip = daysMode ? clamp((t - T.days - i * 0.12) / 0.25) : 0; const jt = T.judge + i * 0.15; const done = t >= jt;
          const dead = r.days > CONFIG.deadDays; const bad = done && dead; const good = done && !dead;
          const shake = bad ? Math.sin((t - jt) * 60) * 10 * (1 - clamp((t - jt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.deadRow ? 0.35 : 1;
          const daysNow = Math.round(r.days * easeOut((t - T.days - 0.1 - i * 0.12) / 0.6));
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: ROW_H, borderRadius: 28, zIndex: 5,
              background: bad ? '#1f1112' : good ? '#101a13' : C.panel, border: `3px solid ${bad ? C.red : good ? C.green : C.line}`,
              boxShadow: good ? `0 0 ${30 + 15 * Math.sin(t * 6)}px rgba(94,227,143,.35)` : bad ? '0 0 50px rgba(229,56,59,.35)' : 'none',
              opacity: (1 - out) * dim * clamp((t - T.rows - i * 0.1) / 0.15), transform: `translateX(${shake + (1 - inK) * 160}px) translateY(${out * 120}px) rotateX(${(flip > 0 && flip < 1 ? Math.sin(flip * Math.PI) * 25 : 0)}deg)`}}>
              <div style={{position: 'absolute', left: 36, top: 26, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', left: 36, top: 92, fontSize: 32, fontWeight: 700, color: '#cfc7c1'}}>{daysMode ? `${r.math.split(' ×')[0]} units · ${r.rate}` : (t >= vt ? r.math : 'units × landed cost')}</div>
              <div style={{position: 'absolute', right: 36, top: 24, fontSize: 56, fontWeight: 900, fontVariantNumeric: 'tabular-nums',
                color: bad ? C.red : good ? C.green : C.white}}>{daysMode ? `${daysNow} days` : (t >= vt ? money(r.cash * vp) : '—')}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 22, height: 34, borderRadius: 17, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes} />
        </Canvas3D>
        {t >= T.total && t < T.focus && (
          <div style={{position: 'absolute', left: 70, top: 1262, width: 900, height: 120, borderRadius: 28, zIndex: 25, background: C.white, color: C.bg,
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, fontWeight: 900, letterSpacing: -1.5,
            transform: `scale(${0.7 + 0.3 * totalK})`, opacity: 1 - clamp((t - T.focus + 0.2) / 0.2)}}>
            {daysMode ? <span>overall: <span style={{color: '#1f8a4c'}}>67 days</span>. fine?</span> : <span><span style={{color: '#c62f32'}}>{CONFIG.total.split(' tied')[0]}</span> tied up</span>}
          </div>
        )}
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 150, top: 1262, zIndex: 30, fontSize: 52, fontWeight: 900, background: C.red, padding: '14px 28px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-5deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)', border: `5px solid ${C.white}`}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={380} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(31,17,18,.88)', border: `4px solid ${C.red}`,
            boxShadow: '0 0 80px rgba(229,56,59,.3)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.red}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -5, color: C.white, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 1.0 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 38, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 1.0) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
