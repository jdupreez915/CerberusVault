/**
 * DAILY VIDEO — 2026-11-30 · format B (maths breakdown) · Ecom Operating System.
 * Idea (example figures): a $12,000 sales month − $4,200 product − $1,300 shipping − $3,600 ads − $960 fees & refunds
 *       − $400 apps & tools = $1,540 kept (12.8% of sales). The weekly P&L tab shows this every week, not once a year.
 * Timeline (s): 0 hook + "TOTAL SALES $12,000" card · 0.9 "BEFORE COSTS" stamp · 2.5 caption · 2.8–4.4 five cost rows + 3D bars,
 *               headline counts down · 5.4 = $1,540 · 6.8 punch-in 12.8% · 8.4 debate bubble · 10.4 payoff (3D ring) · 12.6 end card · 15.0 end.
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
  hook: ['Watch a', '[$12,000] month', 'shrink.'],
  sales: 12000,
  rows: [
    {label: 'Product cost', v: 4200},
    {label: 'Shipping', v: 1300},
    {label: 'Ads', v: 3600},
    {label: 'Fees + refunds', v: 960},
    {label: 'Apps + tools', v: 400},
  ],
  kept: 1540, pct: '12.8%',
  captions: [
    {at: 2.5, text: 'Now take out [costs]'}, {at: 5.4, text: 'You keep [$1,540]'}, {at: 6.8, text: 'Of every [$100]…'},
    {at: 8.4, text: '[Hot] take:'}, {at: 10.4, text: 'Check it [weekly]'},
  ],
  debate: 'Your Shopify dashboard\ncan’t tell you if you\n[made money.]',
  payoff: {kicker: 'NOVEMBER · EXAMPLE P&L', rows: [{n: 'Sales', v: '$12,000', good: false}, {n: 'You kept', v: '$1,540', good: true}], note: 'P&L tab · 10 minutes a week'},
  end: {line1: 'Know your profit', line2: 'every week.', product: 'Ecom Operating System', pillSize: 42},
  t: {rows: 2.8, rowGap: 0.4, total: 5.4, flip: 6.8, debate: 8.4, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const ROW0 = 470, ROW_H = 110, ROW_GAP = 124, BAR_X = 106, BAR_W = 520;
const money = (v: number) => (v < 0 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');

/** Hook visual: a sales-dashboard card readable from frame 1; a red BEFORE COSTS stamp slams on at 0.9 s. */
const SalesCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const hit = t >= 0.9; const st = hit ? backOut((t - 0.9) / 0.25) : 0;
  const shake = hit && t < 1.3 ? 14 * Math.sin((t - 0.9) * 60) * (1 - (t - 0.9) / 0.4) : 0;
  const squeeze = hit ? 1 - 0.06 * easeOut((t - 1.3) / 0.6) : 1;
  return (
    <div style={{position: 'absolute', left: 70, top: 720, width: 900, zIndex: 20, opacity: 1 - out, transform: `translateY(${out * 40}px) translateX(${shake}px) scaleX(${squeeze})`}}>
      <div style={{borderRadius: 32, background: C.panel, border: `3px solid ${hit ? C.red : C.line}`, padding: '34px 40px'}}>
        <div style={{fontSize: 32, fontWeight: 800, letterSpacing: 3, color: C.muted}}>TOTAL SALES · NOVEMBER</div>
        <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -7, lineHeight: 1.05, color: C.green, fontVariantNumeric: 'tabular-nums'}}>$12,000</div>
        <div style={{fontSize: 40, fontWeight: 800, color: C.white}}>▲ 214 orders this month</div>
      </div>
      {hit && <div style={{position: 'absolute', right: 26, top: 64, border: `8px solid ${C.red}`, color: C.red, borderRadius: 18, padding: '8px 24px', fontSize: 70, fontWeight: 900,
        background: 'rgba(10,9,9,.85)', letterSpacing: 2, transform: `rotate(-11deg) scale(${2.2 - 1.2 * st})`, opacity: clamp((t - 0.9) / 0.08)}}>BEFORE COSTS</div>}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const flipped = t >= T.flip;
  const zoom = flipped && t < T.debate ? 1 + 0.08 * easeOut((t - T.flip) / 0.35) : (t >= T.total && t < T.flip ? 1 + 0.04 * easeOut((t - T.total) / 0.3) : 1);
  const rowsOut = flipped ? easeOut((t - T.flip - 0.5) / 0.35) : 0;
  const rowTop = (i: number) => ROW0 + (i + 1) * ROW_GAP;
  const lanes: Lane3D[] = CONFIG.rows.map((r, i) => ({y: rowTop(i) + 88, fromX: BAR_X, maxW: BAR_W, value: r.v, scaleMax: 4200,
    startS: T.rows + i * T.rowGap + 0.1, resultS: T.total, good: false}));
  const left = CONFIG.rows.reduce((a, r, i) => a - r.v * easeOut((t - T.rows - i * T.rowGap - 0.1) / 0.4), CONFIG.sales);
  const slam = t >= T.flip + 0.55 ? backOut((t - T.flip - 0.55) / 0.3) : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: t < T.flip ? '540px 1260px' : '540px 900px'}}>
        <ExampleLabel dim={t >= T.debate && t < T.payoff} />
        <Hook lines={CONFIG.hook} />
        <SalesCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {t >= T.rows - 0.3 && rowsOut < 1 && (
          <div style={{position: 'absolute', left: 70, top: ROW0, width: 900, height: ROW_H, borderRadius: 24, zIndex: 5, background: '#101a13', border: `3px solid ${C.green}`,
            opacity: clamp((t - T.rows + 0.3) / 0.15) * (1 - rowsOut), transform: `translateY(${rowsOut * -60}px)`}}>
            <div style={{position: 'absolute', left: 30, top: 26, fontSize: 44, fontWeight: 900}}>Total sales</div>
            <div style={{position: 'absolute', right: 30, top: 18, fontSize: 60, fontWeight: 900, color: C.green, fontVariantNumeric: 'tabular-nums'}}>{money(CONFIG.sales)}</div>
          </div>
        )}
        {t >= T.rows && rowsOut < 1 && CONFIG.rows.map((r, i) => {
          const st = T.rows + i * T.rowGap; if (t < st) return null;
          const k = backOut((t - st) / 0.3);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: rowTop(i), width: 900, height: ROW_H, borderRadius: 24, zIndex: 5,
              background: t >= T.total ? '#1f1112' : C.panel, border: `3px solid ${t >= T.total ? C.red : C.line}`,
              opacity: clamp((t - st) / 0.12) * (1 - rowsOut), transform: `translateX(${(1 - k) * 180}px) translateY(${rowsOut * -60}px)`}}>
              <div style={{position: 'absolute', left: 30, top: 12, fontSize: 42, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 30, top: 20, fontSize: 56, fontWeight: 900, color: C.red, fontVariantNumeric: 'tabular-nums'}}>{money(-r.v)}</div>
            </div>
          );
        })}
        {t >= T.rows + 0.2 && rowsOut < 1 && (
          <div style={{position: 'absolute', left: 70, top: rowTop(5) + 6, width: 900, height: 120, borderRadius: 24, zIndex: 5, background: t >= T.total ? C.green : 'transparent',
            color: t >= T.total ? C.bg : C.white, border: `3px dashed ${t >= T.total ? C.green : C.line}`, display: 'flex', alignItems: 'center', padding: '0 30px',
            boxShadow: t >= T.total ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.45)` : 'none',
            opacity: 1 - rowsOut, transform: `scale(${t >= T.total ? 1 + 0.06 * (1 - clamp((t - T.total) / 0.3)) : 1})`}}>
            <div style={{fontSize: 46, fontWeight: 900}}>= you keep</div>
            <div style={{marginLeft: 'auto', fontSize: 80, fontWeight: 900, fontVariantNumeric: 'tabular-nums'}}>{money(t >= T.total ? CONFIG.kept : left)}</div>
          </div>
        )}
        {rowsOut < 1 && <Canvas3D zIndex={10} opacity={1 - rowsOut}>
          <Drifters />
          <Bars3D lanes={lanes.filter((l) => t >= l.startS)} />
        </Canvas3D>}
        {t >= T.flip + 0.55 && t < T.debate && (
          <div style={{position: 'absolute', left: 70, top: 520, width: 900, textAlign: 'center', zIndex: 30, opacity: clamp((t - T.flip - 0.55) / 0.1)}}>
            <div style={{fontSize: 84, fontWeight: 900, letterSpacing: -2, color: '#cfc7c1'}}>$1,540 ÷ $12,000</div>
            <div style={{fontSize: 270, fontWeight: 900, letterSpacing: -12, lineHeight: 1, color: C.green, marginTop: 10, transform: `scale(${2 - slam})`, textShadow: '0 0 60px rgba(94,227,143,.45)'}}>{CONFIG.pct}</div>
            {t >= T.flip + 1.0 && <div style={{display: 'inline-block', marginTop: 40, fontSize: 46, fontWeight: 900, background: C.white, color: C.bg, padding: '14px 28px', borderRadius: 16,
              transform: `rotate(-3deg) scale(${backOut((t - T.flip - 1.0) / 0.25)})`}}>$12.83 of every $100 is yours</div>}
          </div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={870} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 520, width: 900, height: 700, borderRadius: 36, background: 'rgba(16,26,19,.88)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 50, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            {CONFIG.payoff.rows.map((r, i) => {
              const at = T.payoff + 0.3 + i * 0.6; if (t < at) return null;
              const k = backOut((t - at) / 0.3);
              return (
                <div key={i} style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', margin: '26px 50px 0', transform: `scale(${0.8 + 0.2 * k})`, opacity: clamp((t - at) / 0.1)}}>
                  <div style={{fontSize: 60, fontWeight: 900, color: C.white, whiteSpace: 'nowrap'}}>{r.n}</div>
                  <div style={{fontSize: 104, fontWeight: 900, letterSpacing: -4, color: r.good ? C.green : '#cfc7c1', fontVariantNumeric: 'tabular-nums',
                    textShadow: r.good ? '0 0 40px rgba(94,227,143,.45)' : 'none'}}>{r.v}</div>
                </div>
              );
            })}
            {t >= T.payoff + 1.3 && (
              <div style={{display: 'inline-block', marginTop: 34, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 42, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 1.3) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
