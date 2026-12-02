/**
 * DAILY VIDEO — 2026-12-02 · format A (three rows) · Influencer & UGC Outreach CRM.
 * Idea (example figures): three creators, $350 each, tracked by code. AOV ~$41.33.
 *       210K followers → 3 orders, 0.35x ROAS ✗ DROP · 48K → 9 orders, 1.06x ✗ TEST AGAIN · 9K → 26 orders, 3.07x ✓ REBOOK.
 * Timeline (s): 0 hook + creator card · 0.35 red "3 ORDERS" stamp · 1.2 "paid $350" tag · 2.6 lanes · 2.9 order bars grow (3D)
 *               · 5.3 verdicts · 6.8 punch-in + badge · 8.2 debate bubble · 10.4 payoff (REBOOK, 3D ring) · 12.6 end card · 15.0 end.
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
  hook: ['Stop rebooking', 'your [biggest]', 'creator.'],
  quote: {slashAt: 0.1, tagAt: 1.2, tag: 'paid $350 · 0.35x ROAS'},
  creator: {u: '@big.account', followers: '210K', stats: [['Followers', '210K'], ['Avg views', '64K'], ['Code uses', '3']]},
  stamp: '3 ORDERS',
  sub: '3 creators · $350 each · tracked by code (example)',
  scaleMax: 28,
  rows: [
    {label: '210K FOLLOWERS', value: 3, running: (p: number) => `${Math.round(3 * p)} orders`, result: '✗ DROP', good: false, tag: '3 orders · 0.35x ROAS'},
    {label: '48K FOLLOWERS', value: 9, running: (p: number) => `${Math.round(9 * p)} orders`, result: '✗ TEST AGAIN', good: false, tag: '9 orders · 1.06x ROAS'},
    {label: '9K FOLLOWERS', value: 26, running: (p: number) => `${Math.round(26 * p)} orders`, result: '✓ REBOOK', good: true, tag: '26 orders · 3.07x ROAS'},
  ],
  trackNote: 'orders from their code',
  focusRow: 2, badge: 'SMALLEST ACCOUNT · MOST ORDERS',
  captions: [
    {at: 2.5, text: 'Same [$350] each'}, {at: 5.3, text: 'Two [flops]'}, {at: 6.8, text: 'The [winner]'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.4, text: 'Rebook on [orders]'},
  ],
  debate: 'Follower count is the\n[worst way] to pick\nwho to rebook.',
  payoff: {kicker: 'VERDICT · FROM CODE USES', value: 'REBOOK', formula: '9K-follower creator · $350 paid\n26 orders · 3.07x ROAS', note: 'example · Influencer & UGC CRM'},
  end: {line1: 'Rebook on orders.', line2: 'Not followers.', product: 'Influencer & UGC CRM', pillSize: 40},
  t: {bars: 2.9, barGap: 0.7, results: 5.3, resultGap: 0.35, focus: 6.8, debate: 8.2, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const TOP = [640, 900, 1160]; const LANE_H = 220; const TRACK_X = 106; const TRACK_W = 828;

/** Hook visual: a big creator's deal card readable from frame 1; a red "3 ORDERS" stamp slams on, then a "paid $350" tag pops. */
const QuoteCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.quote; const sl = backOut((t - q.slashAt - 0.25) / 0.25); const tg = t >= q.tagAt ? backOut((t - q.tagAt) / 0.3) : 0;
  const on = t >= q.slashAt + 0.25; const cr = CONFIG.creator;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 600, width: 860, height: 520, borderRadius: 40, background: '#1c1918', border: `4px solid ${on ? C.red : C.line}`,
        boxShadow: on ? '0 0 70px rgba(229,56,59,.35)' : '0 20px 40px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 44, top: 36, fontSize: 32, fontWeight: 800, letterSpacing: 3, color: C.muted}}>CREATOR DEAL</div>
        <div style={{position: 'absolute', left: 44, top: 100, display: 'flex', alignItems: 'center', gap: 26}}>
          <div style={{width: 120, height: 120, borderRadius: 60, background: `linear-gradient(135deg, ${C.red}, #5c5552)`, border: `5px solid ${C.white}`}} />
          <div><div style={{fontSize: 58, fontWeight: 900, letterSpacing: -1}}>{cr.u}</div>
            <div style={{fontSize: 34, fontWeight: 700, color: C.muted}}>{cr.followers} followers</div></div>
        </div>
        {cr.stats.map(([k, v], i) => (
          <div key={i} style={{position: 'absolute', left: 44 + i * 262, top: 280, width: 240, height: 150, borderRadius: 24, background: '#262120', textAlign: 'center', paddingTop: 22,
            border: i === 2 && on ? `3px solid ${C.red}` : '3px solid transparent'}}>
            <div style={{fontSize: 28, fontWeight: 700, color: C.muted}}>{k}</div>
            <div style={{fontSize: 64, fontWeight: 900, color: i === 2 && on ? C.red : C.white}}>{v}</div>
          </div>
        ))}
        <div style={{position: 'absolute', left: 44, top: 452, fontSize: 32, fontWeight: 800, color: '#cfc7c1'}}>Rebook for another $350?</div>
        {on && <div style={{position: 'absolute', right: 26, top: 22, fontSize: 50, fontWeight: 900, color: C.red, border: `6px solid ${C.red}`, borderRadius: 16,
          padding: '8px 20px', transform: `rotate(7deg) scale(${0.6 + 0.4 * sl})`, background: 'rgba(10,9,9,.88)', letterSpacing: 2}}>{CONFIG.stamp}</div>}
      </div>
      {t >= q.tagAt && (
        <div style={{position: 'absolute', left: 300, top: 1080, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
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
  const lanes3d: Lane3D[] = CONFIG.rows.map((r, i) => ({y: TOP[i] + LANE_H - 26 - 18, fromX: TRACK_X, maxW: TRACK_W, value: r.value, scaleMax: CONFIG.scaleMax,
    startS: T.bars + i * T.barGap, resultS: T.results + i * T.resultGap, good: r.good}));
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 1150px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={100} />
        <QuoteCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 470, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: t >= 2.6 && t < T.results ? clamp((t - 2.6) / 0.2) : 0}}>{CONFIG.sub}</div>
        {lanesIn && CONFIG.rows.map((r, i) => {
          const inK = backOut((t - 2.6 - i * 0.1) / 0.35);
          const st = T.bars + i * T.barGap, rt = T.results + i * T.resultGap, p = easeOut((t - st) / 0.7), done = t >= rt;
          const shake = done && !r.good ? Math.sin((t - rt) * 60) * 10 * (1 - clamp((t - rt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.focusRow ? 0.35 : 1;
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: LANE_H, borderRadius: 28, zIndex: 5,
              background: done ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${done ? (r.good ? C.green : C.red) : C.line}`,
              boxShadow: done && r.good ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.45)` : 'none',
              opacity: (1 - out) * dim * clamp((t - 2.6 - i * 0.1) / 0.15), transform: `translateX(${shake + (1 - inK) * 160}px) translateY(${out * 120}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 30, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 36, top: 26, fontSize: 52, fontWeight: 800, fontVariantNumeric: 'tabular-nums',
                color: done ? (r.good ? C.green : C.red) : C.white}}>{t < st ? '' : done ? r.result : r.running(p)}</div>
              <div style={{position: 'absolute', left: 36, top: 100, fontSize: 32, fontWeight: 700, color: done ? '#cfc7c1' : C.muted}}>{done ? r.tag : CONFIG.trackNote}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 140, top: 1088, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.red, padding: '14px 26px', borderRadius: 16,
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
