/**
 * DAILY VIDEO — 2026-12-22 · format C (product demo) · Ecom Command Center (Store Profit OS + Ecom Operating System).
 * Idea (example figures): a record sales week that made less money. Week 1: 100 orders × $39.99 = $3,999, ads $14/order → $10.13/order → $1,013.
 *   Week 2: 150 orders = $5,999 (+50%), ads crept to $22/order → $2.13/order → $320 (−68%). The weekly P&L view catches it.
 * Trend borrowed: frame-1 Shopify dashboard with rapid sales-notification pop-ups (@courle5 "Just run ads bro", 41x) and the
 *   "two numbers, one keeps far less" revenue-vs-kept framing (@bryanwbowman, 58x) — vidIQ IG/TikTok outliers, last 30 days.
 * Timeline (s): 0 hook + sales pings + 3D coin stack · 2.4 weekly P&L panel (orders, revenue) · 3.2 week 2 column ▲ · 3.9 cost rows
 *               · 4.5 red flags · 5.6 punch-in on ads per order + badge · 7.2 profit row + 3D bars + −68% stamp · 9.0 debate bubble
 *               · 10.8 payoff $2.13 (3D ring) · 12.5 end card · 15.0 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Bars3D, Drifters, PayoffRing, type Lane3D} from './components/Lanes3D';
import {Coins3D} from './components/Coins3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['Stop celebrating', 'your [revenue]', 'screenshot.'],
  sales: {label: 'Sales this week', value: '$5,999', delta: '▲ 50%', every: 0.38, orders: ['#151', '#150', '#149', '#148', '#147']},
  header: 'ECOM COMMAND CENTER · WEEKLY P&L',
  rows: [
    {label: 'Orders', w1: '100', w2: '150', tone: 'good', group: 0},
    {label: 'Revenue', w1: '$3,999', w2: '$5,999', tone: 'good', group: 0},
    {label: 'Ads per order', w1: '$14.00', w2: '$22.00', tone: 'bad', group: 1},
    {label: 'Profit per order', w1: '$10.13', w2: '$2.13', tone: 'bad', group: 1},
  ],
  profit: {label: 'Profit', w1: '$1,013', w2: '$320', v1: 1013, v2: 320, stamp: '−68% PROFIT'},
  focusRow: 2, badge: '+$8 ADS PER ORDER',
  captions: [
    {at: 2.4, text: 'Revenue [up 50%]'}, {at: 3.9, text: 'Now the [costs]'}, {at: 5.6, text: 'Ads ate [$8] more'},
    {at: 7.2, text: 'Profit [down 68%]'}, {at: 9.0, text: '[Hot] take:'}, {at: 10.8, text: 'Check [per order]'},
  ],
  debate: 'Your best sales week\ncan be your\n[worst profit week.]',
  payoff: {kicker: 'WEEK 2 · PROFIT PER ORDER', value: '$2.13', formula: '$39.99 − $12.70 product + ship\n− $2.66 fees − $0.50 − $22 ads', note: 'was $10.13 in week 1 · example'},
  end: {line1: 'Post the profit,', line2: 'not the revenue.', product: 'Ecom Command Center', pillSize: 40},
  t: {panel: 2.4, w1: 2.6, w2: 3.2, costs: 3.9, judge: 4.5, focus: 5.6, profit: 7.2, debate: 9.0, payoff: 10.8, end: 12.5},
};
// --------------------------------------------------------

const ROW_TOP = [480, 620, 760, 900]; const ROW_H = 124; const P_TOP = 1040; const P_H = 260;
const COL1 = 700; const COL2 = 940; // right edges of the week columns (page px)

/** Hook visual: Shopify-style sales tile + order pings (on screen from frame 1). */
const SalesPings: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.15) / 0.25); if (out >= 1) return null;
  const s = CONFIG.sales; const n = Math.min(s.orders.length, 3 + Math.floor(t / s.every));
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 70, top: 520, width: 700, height: 170, borderRadius: 28, background: C.panel, border: `3px solid ${C.line}`, padding: '22px 34px', boxSizing: 'border-box'}}>
        <div style={{fontSize: 34, fontWeight: 700, color: '#b9b0aa'}}>{s.label}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 4}}>
          <div style={{fontSize: 86, fontWeight: 900, letterSpacing: -3, lineHeight: 1}}>{s.value}</div>
          <div style={{fontSize: 40, fontWeight: 900, color: C.bg, background: C.green, borderRadius: 999, padding: '6px 20px', transform: `scale(${0.6 + 0.4 * backOut((t - 0.15) / 0.3)})`}}>{s.delta}</div>
        </div>
      </div>
      {s.orders.slice(0, n).map((o, k) => {
        const born = (k - 2) * s.every; const p = k < 3 ? 1 : backOut((t - born) / 0.25);
        return (
          <div key={k} style={{position: 'absolute', left: 70, top: 720 + k * 128, width: 700, height: 108, borderRadius: 24, background: '#efe8e2', color: C.bg,
            display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', boxSizing: 'border-box', boxShadow: '0 18px 50px rgba(0,0,0,.55)',
            transform: `translateX(${(1 - p) * -120}px) scale(${0.85 + 0.15 * p})`, opacity: clamp(p * 1.5)}}>
            <div style={{width: 62, height: 62, borderRadius: 16, background: '#1f8a4c', color: C.white, fontSize: 40, fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>$</div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 34, fontWeight: 900}}>New order · $39.99</div>
              <div style={{fontSize: 26, fontWeight: 700, color: '#6b6461'}}>Order {o} · just now</div>
            </div>
          </div>);
      })}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.profit; const judged = t >= T.judge;
  const zoom = focus ? 1 + 0.08 * easeOut((t - T.focus) / 0.35) : (t < 2.3 ? 1 + 0.04 * easeOut(t / 2.2) : (t >= T.profit && t < T.debate ? 1 + 0.03 * easeOut((t - T.profit) / 0.5) : 1));
  const origin = focus ? `540px ${ROW_TOP[CONFIG.focusRow] + ROW_H / 2}px` : (t >= T.profit ? `540px ${P_TOP + 130}px` : '540px 800px');
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const panelIn = t >= T.panel;
  const P = CONFIG.profit;
  const lanes: Lane3D[] = t >= T.profit + 0.2 ? [
    {y: P_TOP + 160, fromX: 230, maxW: 690, value: P.v1, scaleMax: 1100, startS: T.profit + 0.2, resultS: T.profit + 0.9, good: true},
    {y: P_TOP + 218, fromX: 230, maxW: 690, value: P.v2, scaleMax: 1100, startS: T.profit + 0.45, resultS: T.profit + 1.0, good: false},
  ] : [];
  const stampK = t >= T.profit + 1.1 ? backOut((t - T.profit - 1.1) / 0.3) : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: origin}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={112} top={130} />
        <SalesPings t={t} />
        {t < 2.6 && <Canvas3D zIndex={15}><Coins3D cx={905} baseY={1360} start={10} max={18} everyS={0.2} outS={2.15} /></Canvas3D>}
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {panelIn && (<div style={{opacity: (1 - out) * clamp((t - T.panel) / 0.2), transform: `translateY(${out * 120}px)`}}>
          <div style={{position: 'absolute', left: 70, top: 345, width: 900, fontSize: 30, fontWeight: 800, letterSpacing: 3, color: C.red, zIndex: 20,
            opacity: focus ? 0.35 : 1}}>{CONFIG.header}</div>
          {['WEEK 1', 'WEEK 2'].map((w, i) => (
            <div key={w} style={{position: 'absolute', left: (i ? COL2 : COL1) - 220, width: 220, textAlign: 'right', top: 405, fontSize: 30, fontWeight: 800, letterSpacing: 2, zIndex: 20,
              color: i ? C.white : '#8d8480', opacity: i ? clamp((t - T.w2) / 0.2) : 1, paddingRight: 30, boxSizing: 'border-box'}}>{w}</div>
          ))}
          {CONFIG.rows.map((r, i) => {
            const start = r.group === 0 ? T.panel + i * 0.1 : T.costs + (i - 2) * 0.12; if (t < start) return null;
            const inK = backOut((t - start) / 0.35);
            const w1On = r.group === 0 ? t >= T.w1 : true; const w2At = r.group === 0 ? T.w2 + i * 0.12 : T.costs + 0.25 + (i - 2) * 0.12;
            const w2On = t >= w2At; const judgeAt = r.group === 0 ? w2At + 0.2 : T.judge + (i - 2) * 0.2; const done = t >= judgeAt;
            const bad = done && r.tone === 'bad'; const good = done && r.tone === 'good';
            const shake = bad ? Math.sin((t - judgeAt) * 60) * 9 * (1 - clamp((t - judgeAt) / 0.35)) : 0;
            const dim = focus && i !== CONFIG.focusRow ? 0.3 : 1;
            return (
              <div key={i} style={{position: 'absolute', left: 70, top: ROW_TOP[i], width: 900, height: ROW_H, borderRadius: 26, zIndex: 5, boxSizing: 'border-box',
                background: bad ? '#1f1112' : good ? '#101a13' : C.panel, border: `3px solid ${bad ? C.red : good ? C.green : C.line}`,
                boxShadow: bad && i === CONFIG.focusRow && focus ? '0 0 70px rgba(229,56,59,.45)' : 'none',
                opacity: dim * clamp((t - start) / 0.15), transform: `translateX(${shake + (1 - inK) * 160}px)`}}>
                <div style={{position: 'absolute', left: 34, top: 0, height: ROW_H - 6, display: 'flex', alignItems: 'center', fontSize: 46, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
                <div style={{position: 'absolute', right: 900 - (COL1 - 70) + 30, top: 0, height: ROW_H - 6, display: 'flex', alignItems: 'center', fontSize: 46, fontWeight: 800,
                  color: '#b9b0aa', fontVariantNumeric: 'tabular-nums'}}>{w1On ? r.w1 : '—'}</div>
                <div style={{position: 'absolute', right: 900 - (COL2 - 70) + 30, top: 0, height: ROW_H - 6, display: 'flex', alignItems: 'center', fontSize: 52, fontWeight: 900,
                  color: bad ? C.red : good ? C.green : C.white, fontVariantNumeric: 'tabular-nums', transform: `scale(${w2On ? 0.7 + 0.3 * backOut((t - w2At) / 0.3) : 1})`, transformOrigin: '100% 50%'}}>
                  {w2On ? r.w2 : '—'}</div>
              </div>
            );
          })}
          {t >= T.profit && (
            <div style={{position: 'absolute', left: 70, top: P_TOP, width: 900, height: P_H, borderRadius: 30, zIndex: 5, boxSizing: 'border-box',
              background: '#1f1112', border: `3px solid ${t >= T.profit + 1.0 ? C.red : C.line}`, opacity: clamp((t - T.profit) / 0.15),
              transform: `translateY(${(1 - backOut((t - T.profit) / 0.35)) * 120}px)`}}>
              <div style={{position: 'absolute', left: 34, top: 22, fontSize: 52, fontWeight: 900, letterSpacing: -1}}>{P.label}</div>
              <div style={{position: 'absolute', right: 900 - (COL1 - 70) + 30, top: 26, fontSize: 48, fontWeight: 800, color: C.green}}>{P.w1}</div>
              <div style={{position: 'absolute', right: 900 - (COL2 - 70) + 30, top: 22, fontSize: 56, fontWeight: 900, color: t >= T.profit + 1.0 ? C.red : C.white}}>{P.w2}</div>
              <div style={{position: 'absolute', left: 34, top: 140, fontSize: 30, fontWeight: 800, color: '#8d8480', letterSpacing: 2}}>WK 1</div>
              <div style={{position: 'absolute', left: 34, top: 198, fontSize: 30, fontWeight: 800, color: '#8d8480', letterSpacing: 2}}>WK 2</div>
            </div>
          )}
        </div>)}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 300, top: 905, zIndex: 30, fontSize: 52, fontWeight: 900, background: C.red, padding: '14px 28px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)', border: `5px solid ${C.white}`}}>{CONFIG.badge}</div>
        )}
        {stampK > 0 && t < T.payoff && (
          <div style={{position: 'absolute', left: 420, top: 1320, zIndex: 30, fontSize: 54, fontWeight: 900, background: C.white, color: '#c62f32', padding: '12px 28px', borderRadius: 16,
            whiteSpace: 'nowrap', transform: `rotate(-5deg) scale(${stampK})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)', opacity: 1 - out}}>{P.stamp}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={380} color={C.red} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(31,17,18,.88)', border: `4px solid ${C.red}`,
            boxShadow: '0 0 80px rgba(229,56,59,.3)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2), boxSizing: 'border-box',
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.red}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 190, fontWeight: 900, letterSpacing: -5, color: C.white, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 0.8 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 38, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 0.8) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
