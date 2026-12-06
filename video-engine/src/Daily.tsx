/**
 * DAILY VIDEO — 2026-12-06 · format B (maths breakdown) · Influencer & UGC Outreach CRM.
 * Idea (example figures): one creator post with 48.2K views. Real cost = $250 fee + $18 free product + $12 shipping = $280.
 *       Code orders: 26 × $33.06 avg = $860. $860 ÷ $280 = 3.07x ROAS → REBOOK. Views never enter the maths.
 * Timeline (s): 0 hook + views card · 0.3 punch-in · 1.2 "REBOOK?" tag · 2.4 rows slide in · 2.7/3.4/4.1 cost bars (3D) · 4.9 code-sales bar
 *               · 6.0 colour results · 6.8 punch-in on code row + badge · 8.2 debate bubble · 10.4 payoff (REBOOK, 3D ring) · 12.6 end card · 15.0 end.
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
  hook: ['Stop judging', 'creators by', '[views.]'],
  card: {kicker: 'CREATOR POST · VIEWS', value: '48.2K', sub: '3.1K likes · 212 comments', tagAt: 1.2, tag: 'REBOOK?'},
  parts: [
    {label: 'CREATOR FEE', metric: 'flat fee, 1 Reel', amt: 250, sign: '−', good: false, cost: true},
    {label: 'FREE PRODUCT', metric: 'your unit cost', amt: 18, sign: '−', good: false, cost: true},
    {label: 'SHIPPING IT', metric: 'to the creator', amt: 12, sign: '−', good: false, cost: true},
    {label: 'CODE ORDERS', metric: '26 orders × $33.06 avg', amt: 860, sign: '+', good: true, cost: false},
  ],
  scaleMax: 860,
  focusRow: 3, badge: 'THE ONLY NUMBER THAT PAYS',
  captions: [
    {at: 2.4, text: 'The [real] cost'}, {at: 4.9, text: 'Now the [code]'}, {at: 6.8, text: '[26] orders'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.4, text: 'Codes, not [views]'},
  ],
  debate: 'A 2M-view creator\ncan lose to a\n[20K-view one.]',
  payoff: {kicker: 'VERDICT · 3.07x ROAS', value: 'REBOOK', formula: '$860 code sales ÷ $280 real cost\nViews never entered the maths.', note: 'example · Influencer & UGC CRM'},
  end: {line1: 'Judge creators', line2: 'by codes.', product: 'Influencer & UGC Outreach CRM', pillSize: 32},
  t: {rows: 2.4, bars: 2.7, barGap: 0.7, sales: 4.9, results: 6.0, resultGap: 0.15, focus: 6.8, debate: 8.2, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const TOP = [520, 730, 940, 1150]; const ROW_H = 196; const TRACK_X = 106; const TRACK_W = 828;
const startOf = (i: number) => (i < 3 ? CONFIG.t.bars + i * CONFIG.t.barGap : CONFIG.t.sales);

/** Hook visual: a big "views" card readable on frame 1; a "REBOOK?" tag pops in, then the card is struck through. */
const ViewsCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.15) / 0.25); if (out >= 1) return null;
  const k = CONFIG.card; const tg = t >= k.tagAt ? backOut((t - k.tagAt) / 0.3) : 0;
  const strike = easeOut((t - 1.7) / 0.3);
  const count = 0.9 + 0.1 * easeOut(t / 0.5);
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 640, width: 860, height: 520, borderRadius: 40, background: '#1c1918', border: `4px solid ${C.line}`,
        boxShadow: '0 0 70px rgba(239,232,226,.08)'}}>
        <div style={{position: 'absolute', left: 48, top: 40, fontSize: 34, fontWeight: 800, letterSpacing: 3, color: C.muted}}>{k.kicker}</div>
        <div style={{position: 'absolute', left: 40, top: 90, fontSize: 250, fontWeight: 900, letterSpacing: -12, lineHeight: 1, color: C.white,
          fontVariantNumeric: 'tabular-nums'}}>{(48.2 * count).toFixed(1)}K</div>
        <div style={{position: 'absolute', left: 48, top: 380, fontSize: 44, fontWeight: 700, color: '#b9b0aa'}}>{k.sub}</div>
        {strike > 0 && <div style={{position: 'absolute', left: 30, top: 205, height: 22, width: 790 * strike, background: C.red, borderRadius: 11, transform: 'rotate(-6deg)',
          transformOrigin: '0 50%', boxShadow: '0 0 30px rgba(229,56,59,.6)'}} />}
      </div>
      {t >= k.tagAt && (
        <div style={{position: 'absolute', left: 560, top: 595, zIndex: 25, fontSize: 64, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(5deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{k.tag}</div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : (t < 2.4 ? 1 + 0.05 * easeOut((t - 0.3) / 0.4) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const rowsIn = t >= T.rows;
  const lanes3d: Lane3D[] = CONFIG.parts.map((r, i) => ({y: TOP[i] + ROW_H - 26 - 18, fromX: TRACK_X, maxW: TRACK_W, value: r.amt, scaleMax: CONFIG.scaleMax,
    startS: startOf(i), resultS: T.results + i * T.resultGap, good: r.good}));
  const cost = CONFIG.parts.reduce((s, r, i) => s + (r.cost ? r.amt * easeOut((t - startOf(i)) / 0.7) : 0), 0);
  const sales = CONFIG.parts[3].amt * easeOut((t - T.sales) / 0.7);
  const salesOn = t >= T.sales;
  const done = t >= T.results;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 1250px' : '540px 900px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={118} outAtS={2.2} />
        <ViewsCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {rowsIn && t < T.payoff + 0.4 && (
          <div style={{position: 'absolute', left: 70, top: 330, width: 900, zIndex: 20, display: 'flex', alignItems: 'baseline', gap: 18, whiteSpace: 'nowrap',
            opacity: (1 - out) * clamp((t - T.rows) / 0.2)}}>
            <div style={{fontSize: 40, fontWeight: 700, color: '#b9b0aa'}}>Real cost</div>
            <div style={{fontSize: 92, fontWeight: 900, letterSpacing: -3, fontVariantNumeric: 'tabular-nums', color: C.red}}>${Math.round(cost)}</div>
            {salesOn && <>
              <div style={{fontSize: 40, fontWeight: 700, color: '#b9b0aa', marginLeft: 14}}>Sales</div>
              <div style={{fontSize: 92, fontWeight: 900, letterSpacing: -3, fontVariantNumeric: 'tabular-nums', color: C.green,
                transform: `scale(${done ? 1 + 0.18 * (1 - clamp((t - T.results) / 0.35)) : 1})`, transformOrigin: '0 70%'}}>${Math.round(sales)}</div>
            </>}
          </div>
        )}
        {rowsIn && CONFIG.parts.map((r, i) => {
          const inK = backOut((t - T.rows - i * 0.1) / 0.35);
          const st = startOf(i), rt = T.results + i * T.resultGap, p = easeOut((t - st) / 0.7), rd = t >= rt;
          const pop = rd && r.good ? Math.sin((t - rt) * 40) * 8 * (1 - clamp((t - rt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.focusRow ? 0.35 : 1;
          const col = rd ? (r.good ? C.green : C.red) : C.white;
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: ROW_H, borderRadius: 28, zIndex: 5,
              background: rd ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${rd ? (r.good ? C.green : C.red) : C.line}`,
              boxShadow: rd && r.good ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.4)` : 'none',
              opacity: (1 - out) * dim * clamp((t - T.rows - i * 0.1) / 0.15), transform: `translateX(${(1 - inK) * 160}px) translateY(${pop + out * 120}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 16, fontSize: 50, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', left: 36, top: 76, fontSize: 30, fontWeight: 700, color: rd ? '#cfc7c1' : C.muted}}>{r.metric}</div>
              <div style={{position: 'absolute', right: 36, top: 20, fontSize: 60, fontWeight: 900, fontVariantNumeric: 'tabular-nums', color: col}}>
                {t < st ? '' : `${r.sign}$${Math.round(r.amt * p)}`}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 150, top: 1080, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.green, color: C.bg, padding: '14px 26px', borderRadius: 16,
            whiteSpace: 'nowrap', transform: `rotate(-3deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(94,227,143,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 160, fontWeight: 900, letterSpacing: -5, color: C.green, lineHeight: 1, marginTop: 10}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 38, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 1.0 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 36, fontWeight: 800, color: C.green, transform: `scale(${backOut((t - T.payoff - 1.0) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
