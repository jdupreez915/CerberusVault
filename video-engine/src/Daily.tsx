/**
 * DAILY VIDEO — 2026-12-07 · format C (product demo) · Ecom Operating System.
 * Idea (example figures): the Monday check-in. A 10:00 stopwatch runs while the workbook fills tab by tab
 *       (orders 142 · $5,680, ads $1,450, stock 3 SKUs, cash $7,900), then the week's scorecard builds itself:
 *       sales $5,680 − costs $4,440 = profit $1,240, plus one red flag (hoodie: 9 days of stock). Done in 8:13.
 * Timeline (s): 0 hook + stopwatch (3D timer ring) · 1.0 MONDAY tag · 2.4 workbook slides in · 2.6/3.6/4.6/5.6 tabs fill
 *               · 6.6 layout shift → scorecard with 3D bars · 7.8 red flag + punch-in · 8.8 debate bubble · 10.8 payoff (8:13, 3D ring)
 *               · 12.6 end card · 15.0 end.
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
  hook: ['Your whole week.', '[10 minutes.]'],
  tag: 'EVERY MONDAY',
  steps: [
    {tab: 'ORDERS', label: 'Paste orders', metric: 'export from Shopify', value: '142 · $5,680'},
    {tab: 'ADS', label: 'Add ad spend', metric: 'Meta + TikTok, last 7 days', value: '$1,450'},
    {tab: 'STOCK', label: 'Count stock', metric: '3 SKUs on hand', value: '3 SKUs'},
    {tab: 'CASH', label: 'Bank balance', metric: 'one number, Monday a.m.', value: '$7,900'},
  ],
  score: [
    {label: 'SALES', metric: '142 orders this week', amt: 5680, sign: '', good: true},
    {label: 'ALL COSTS', metric: 'product · ship · ads · fees', amt: 4440, sign: '−', good: false},
    {label: 'PROFIT', metric: 'what the week actually made', amt: 1240, sign: '', good: true},
  ],
  flag: '⚠ HOODIE · 9 DAYS OF STOCK LEFT',
  captions: [
    {at: 2.4, text: 'Paste [orders]'}, {at: 3.6, text: 'Add [ad spend]'}, {at: 4.6, text: 'Count [stock]'}, {at: 5.6, text: 'Check [cash]'},
    {at: 6.6, text: 'Your [week]'}, {at: 7.8, text: 'One [flag]'}, {at: 10.8, text: '[Done.]'},
  ],
  debate: 'Checking sales every day\nisn’t knowing your numbers.\n[A weekly P&L is.]',
  payoff: {kicker: 'MONDAY CHECK-IN · DONE', value: '8:13', formula: 'Profit, ads, stock, cash.\nOne workbook. Every Monday.', note: 'example · Ecom Operating System'},
  end: {line1: 'Know your week', line2: 'every Monday.', product: 'Ecom Operating System', pillSize: 40},
  t: {panel: 2.4, step0: 2.6, stepGap: 1.0, score: 6.6, flag: 7.8, debate: 8.8, payoff: 10.8, end: 12.6},
};
// --------------------------------------------------------

const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
/** Seconds left on the 10:00 stopwatch at video time t (compressed: the workbook part eats ~8 minutes). */
const remaining = (t: number) => {
  const T = CONFIG.t;
  if (t < T.panel) return 600 - t * 3;
  const a = 600 - T.panel * 3; const end = T.step0 + 4 * T.stepGap - 0.2;
  return a - (a - 107) * easeOut((t - T.panel) / (end - T.panel));
};

/** Depleting red 3D timer ring around the stopwatch digits. */
const TimerRing: React.FC<{cx: number; cy: number; r: number; frac: number; t: number}> = ({cx, cy, r, frac, t}) => {
  const [x, y] = px(cx, cy);
  return (<>
    <mesh position={[x, y, -60]} rotation={[0.35 * Math.sin(t * 1.4), 0.3 * Math.cos(t * 1.1), Math.PI / 2]}>
      <torusGeometry args={[r, 22, 20, 120, Math.max(0.01, Math.PI * 2 * frac)]} />
      <meshStandardMaterial color={C.red} emissive={C.red} emissiveIntensity={0.35} metalness={0.4} roughness={0.25} />
    </mesh>
    <mesh position={[x, y, -90]} rotation={[0.35 * Math.sin(t * 1.4), 0.3 * Math.cos(t * 1.1), 0]}>
      <torusGeometry args={[r, 8, 12, 120]} />
      <meshStandardMaterial color={'#3a3433'} metalness={0.3} roughness={0.5} />
    </mesh>
  </>);
};

const SC_TOP = [470, 680, 890]; const SC_H = 186; const TRACK_X = 106; const TRACK_W = 828;

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const rem = remaining(t);
  const hookOut = clamp((t - 2.15) / 0.25);
  const focus = t >= T.flag + 0.2 && t < T.debate;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.flag - 0.2) / 0.35) : (t < 2.3 ? 1 + 0.05 * easeOut((t - 0.3) / 0.4) : 1);
  const panelIn = t >= T.panel && t < T.score + 0.4;
  const panelOut = easeOut((t - T.score) / 0.35);
  const scoreOn = t >= T.score && t < T.payoff + 0.4;
  const scoreOut = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const stepAt = (i: number) => T.step0 + i * T.stepGap;
  const barStart = (i: number) => T.score + 0.25 + i * 0.35;
  const lanes3d: Lane3D[] = CONFIG.score.map((r, i) => ({y: SC_TOP[i] + SC_H - 26 - 18, fromX: TRACK_X, maxW: TRACK_W, value: r.amt, scaleMax: 5680,
    startS: barStart(i), resultS: barStart(i) + 0.7, good: r.good}));
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 1180px' : '540px 900px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={128} outAtS={2.2} />

        {/* HOOK: stopwatch readable on frame 1, 3D ring depletes */}
        {hookOut < 1 && (<>
          <Canvas3D zIndex={10} opacity={1 - hookOut}>
            <Drifters />
            <TimerRing cx={540} cy={930} r={300} frac={rem / 600} t={t} />
          </Canvas3D>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 800, textAlign: 'center', zIndex: 20, opacity: 1 - hookOut,
            fontSize: 230, fontWeight: 900, letterSpacing: -8, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{mmss(rem)}</div>
          {t >= 1.0 && (
            <div style={{position: 'absolute', left: 540, top: 1080, zIndex: 25, fontSize: 52, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
              borderRadius: 18, padding: '12px 30px', opacity: 1 - hookOut, transform: `translateX(-50%) rotate(-4deg) scale(${backOut((t - 1.0) / 0.3)})`,
              boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{CONFIG.tag}</div>
          )}
        </>)}

        <BeatCaption beats={CONFIG.captions} until={T.end} />

        {/* DEMO part 1: the workbook fills tab by tab while the timer runs */}
        {panelIn && (() => {
          const inK = backOut((t - T.panel) / 0.35);
          const active = CONFIG.steps.reduce((a, _s, i) => (t >= stepAt(i) ? i : a), -1);
          return (
            <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: (1 - panelOut) * clamp((t - T.panel) / 0.15),
              transform: `translateY(${(1 - inK) * 200 - panelOut * 160}px) scale(${1 - 0.1 * panelOut})`}}>
              <div style={{position: 'absolute', left: 70, top: 335, display: 'flex', alignItems: 'center', gap: 14, fontSize: 46, fontWeight: 900,
                fontVariantNumeric: 'tabular-nums', color: rem < 150 ? C.green : C.white}}>
                <span style={{width: 26, height: 26, borderRadius: 13, background: C.red, opacity: 0.6 + 0.4 * Math.sin(t * 10)}} />
                {mmss(rem)} <span style={{fontSize: 34, fontWeight: 700, color: C.muted}}>left on the clock</span>
              </div>
              <div style={{position: 'absolute', left: 70, top: 420, width: 900, height: 820, borderRadius: 32, background: C.panel, border: `3px solid ${C.line}`, overflow: 'hidden'}}>
                <div style={{display: 'flex', height: 92, borderBottom: `3px solid ${C.line}`, background: '#120f0f'}}>
                  {CONFIG.steps.map((s, i) => (
                    <div key={i} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, fontWeight: 900, letterSpacing: 2,
                      color: i === active ? C.bg : t >= stepAt(i) + 0.7 ? C.green : C.muted, background: i === active ? C.white : 'transparent'}}>{s.tab}</div>
                  ))}
                </div>
                {CONFIG.steps.map((s, i) => {
                  const st = stepAt(i); const on = t >= st; const done = t >= st + 0.6;
                  const typed = clamp((t - st - 0.1) / 0.4);
                  const pop = done ? backOut((t - st - 0.6) / 0.25) : 0;
                  return (
                    <div key={i} style={{position: 'absolute', left: 30, top: 122 + i * 170, width: 840, height: 150, borderRadius: 24,
                      background: i === active ? '#221d1c' : done ? '#101a13' : '#141111', border: `3px solid ${i === active ? C.white : done ? C.green : C.line}`,
                      transform: `scale(${i === active ? 1 + 0.03 * (1 - clamp((t - st) / 0.3)) : 1})`}}>
                      <div style={{position: 'absolute', left: 30, top: 20, fontSize: 48, fontWeight: 900, letterSpacing: -1, color: on ? C.white : C.muted}}>{s.label}</div>
                      <div style={{position: 'absolute', left: 30, top: 84, fontSize: 30, fontWeight: 700, color: C.muted}}>{s.metric}</div>
                      <div style={{position: 'absolute', right: 120, top: 44, fontSize: 52, fontWeight: 900, fontVariantNumeric: 'tabular-nums',
                        color: done ? C.green : C.white}}>{on ? s.value.slice(0, Math.ceil(s.value.length * typed)) : ''}</div>
                      <div style={{position: 'absolute', right: 30, top: 41, width: 68, height: 68, borderRadius: 34, border: `4px solid ${done ? C.green : C.line}`,
                        background: done ? C.green : 'transparent', color: C.bg, fontSize: 44, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transform: `scale(${done ? pop : 1})`}}>{done ? '✓' : ''}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* DEMO part 2: layout shift → the week's scorecard with 3D bars + one red flag */}
        {scoreOn && (<>
          <div style={{position: 'absolute', left: 70, top: 345, zIndex: 20, fontSize: 38, fontWeight: 800, letterSpacing: 4, color: C.muted,
            opacity: (1 - scoreOut) * clamp((t - T.score) / 0.2)}}>WEEK 49 · SCORECARD</div>
          {CONFIG.score.map((r, i) => {
            const inK = backOut((t - T.score - i * 0.1) / 0.35); const st = barStart(i); const p = easeOut((t - st) / 0.7); const rd = t >= st + 0.7;
            const dim = focus ? 0.4 : 1; const hero = i === 2;
            return (
              <div key={i} style={{position: 'absolute', left: 70, top: SC_TOP[i], width: 900, height: SC_H, borderRadius: 28, zIndex: 5,
                background: rd ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${rd ? (r.good ? C.green : C.red) : C.line}`,
                boxShadow: rd && hero ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.4)` : 'none',
                opacity: (1 - scoreOut) * dim * clamp((t - T.score - i * 0.1) / 0.15), transform: `translateX(${(1 - inK) * -160}px) translateY(${scoreOut * 120}px)`}}>
                <div style={{position: 'absolute', left: 36, top: 16, fontSize: 50, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
                <div style={{position: 'absolute', left: 36, top: 76, fontSize: 30, fontWeight: 700, color: rd ? '#cfc7c1' : C.muted}}>{r.metric}</div>
                <div style={{position: 'absolute', right: 36, top: 18, fontSize: hero ? 72 : 60, fontWeight: 900, fontVariantNumeric: 'tabular-nums',
                  color: rd ? (r.good ? C.green : C.red) : C.white}}>{t < st ? '' : `${r.sign}$${Math.round(r.amt * p).toLocaleString('en-US')}`}</div>
                <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
              </div>
            );
          })}
          <Canvas3D zIndex={10} opacity={(1 - scoreOut) * (focus ? 0.5 : 1)}>
            <Drifters />
            <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
          </Canvas3D>
          {t >= T.flag && (
            <div style={{position: 'absolute', left: 70, top: 1110, width: 900, zIndex: 30, borderRadius: 26, background: '#2a1012', border: `4px solid ${C.red}`,
              padding: '30px 36px', boxShadow: `0 0 ${40 + 25 * Math.sin(t * 8)}px rgba(229,56,59,.5)`, opacity: 1 - scoreOut,
              transform: `scale(${backOut((t - T.flag) / 0.3)}) rotate(-1.5deg)`}}>
              <div style={{fontSize: 46, fontWeight: 900, color: C.white, whiteSpace: 'nowrap'}}>{CONFIG.flag}</div>
              <div style={{fontSize: 32, fontWeight: 700, color: '#e9b3b4', marginTop: 8}}>Supplier lead time: 14 days → reorder today</div>
            </div>
          )}
        </>)}

        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />

        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 200, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 10, fontVariantNumeric: 'tabular-nums'}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 38, fontWeight: 700, color: '#cfc7c1', marginTop: 22, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 0.8 && (
              <div style={{display: 'inline-block', marginTop: 28, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 36, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 0.8) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
