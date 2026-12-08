/**
 * DAILY VIDEO — 2026-12-08 · format A (three rows) · Ad Creative Testing System (when to judge a new ad).
 * Idea (example figures): target CPA $30, so a fair test is ~2× CPA = $60 of spend.
 *   Same ad judged three ways: killed at $10 (0 sales) ✗ · killed after 1 day ($25, 1 sale) ✗ · scored at $60 → 74/100 SCALE ✓.
 * Timeline (s): 0 hook + ad card · 0.35 red KILL stamp · 1.2 "$10 = 1/3 of one sale" tag · 2.6 lanes · 2.9 spend bars grow (3D)
 *               · 5.3 verdicts · 6.8 punch-in on lane 1 + badge · 8.2 debate bubble · 10.4 payoff (3D ring) · 12.6 end card · 15.0 end.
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
const FAIR = 60; // 2× an example $30 target CPA
const CONFIG = {
  showExampleLabel: true,
  hook: ['Stop killing', 'ads after [$10.]'],
  quote: {stampAt: 0.1, tagAt: 1.2, tag: '$10 = 1/3 of one sale'},
  sub: 'same ad · target CPA $30 · fair test ≈ $60',
  rows: [
    {label: 'KILLED AT $10', spend: 10, result: '✗ 0 sales', good: false, tag: 'a third of one sale. no data yet.'},
    {label: 'KILLED AFTER 1 DAY', spend: 25, result: '✗ 1 sale', good: false, tag: 'one day isn’t a test'},
    {label: 'SCORED AT $60', spend: 60, result: '✓ 74 · SCALE', good: true, tag: 'hook, click & checkout all scored'},
  ],
  trackNote: 'spend so far · fair test = $60',
  focusRow: 0, badge: 'NOT ENOUGH DATA TO CALL',
  captions: [
    {at: 2.5, text: 'Same [ad]'}, {at: 5.3, text: 'Two [early kills]'}, {at: 6.8, text: 'Look at [$10]'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.4, text: 'Score it [first]'},
  ],
  debate: 'Killing an ad on day one\nisn’t testing. [It’s guessing.]',
  payoff: {kicker: 'SAME AD · JUDGED AT $60', value: 'SCALE', formula: 'score 74/100 at 2× target CPA\nthe ad lane 1 killed at $10', note: 'example · Ad Creative Testing System'},
  end: {line1: 'Judge the ad,', line2: 'not the first day.', product: 'Ad Creative Testing System', pillSize: 34},
  t: {bars: 2.9, barGap: 0.7, results: 5.3, resultGap: 0.35, focus: 6.8, debate: 8.2, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const TOP = [640, 900, 1160]; const LANE_H = 220; const TRACK_X = 106; const TRACK_W = 828;

/** Hook visual: an ad card readable from frame 1; a red KILL stamp slams on, then the "$10 = 1/3 of one sale" tag pops. */
const AdCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.quote; const on = t >= q.stampAt + 0.25; const sl = backOut((t - q.stampAt - 0.25) / 0.25);
  const tg = t >= q.tagAt ? backOut((t - q.tagAt) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 520, width: 860, height: 560, borderRadius: 40, background: '#1c1918', border: `4px solid ${on ? C.red : C.line}`,
        boxShadow: on ? '0 0 70px rgba(229,56,59,.35)' : '0 20px 40px rgba(0,0,0,.5)'}}>
        <div style={{position: 'absolute', left: 44, top: 36, fontSize: 32, fontWeight: 800, letterSpacing: 3, color: C.muted}}>NEW AD · HOOK V3 · DAY 1</div>
        <div style={{position: 'absolute', left: 44, top: 100, width: 240, height: 300, borderRadius: 26, background: 'linear-gradient(160deg, #5c5552, #2a2524)', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 92, top: 120, width: 0, height: 0, borderTop: '30px solid transparent', borderBottom: '30px solid transparent', borderLeft: `50px solid ${C.white}`, opacity: 0.8}} />
        </div>
        <div style={{position: 'absolute', left: 320, top: 110, fontSize: 36, fontWeight: 700, color: C.muted}}>Spent</div>
        <div style={{position: 'absolute', left: 320, top: 150, fontSize: 110, fontWeight: 900, letterSpacing: -4, lineHeight: 1}}>$10.00</div>
        <div style={{position: 'absolute', left: 320, top: 290, fontSize: 36, fontWeight: 700, color: C.muted}}>Purchases</div>
        <div style={{position: 'absolute', left: 320, top: 330, fontSize: 70, fontWeight: 900, lineHeight: 1}}>0</div>
        <div style={{position: 'absolute', left: 44, top: 440, width: 772, height: 70, borderRadius: 18, background: on ? C.red : '#2a2524', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 38, fontWeight: 900, letterSpacing: 2}}>{on ? 'AD TURNED OFF' : 'ACTIVE'}</div>
        {on && <div style={{position: 'absolute', right: 40, top: 280, fontSize: 96, fontWeight: 900, color: C.red, border: `9px solid ${C.red}`, borderRadius: 20,
          padding: '6px 26px', transform: `rotate(-12deg) scale(${0.5 + 0.5 * sl})`, background: 'rgba(10,9,9,.9)', letterSpacing: 4}}>KILL</div>}
      </div>
      {t >= q.tagAt && (
        <div style={{position: 'absolute', left: 150, top: 1120, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{q.tag}</div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : (t < 2.5 ? 1 + 0.05 * easeOut((t - CONFIG.quote.stampAt - 0.25) / 0.4) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const lanesIn = t >= 2.6;
  const lanes3d: Lane3D[] = CONFIG.rows.map((r, i) => ({y: TOP[i] + LANE_H - 44, fromX: TRACK_X, maxW: TRACK_W, value: r.spend, scaleMax: FAIR,
    startS: T.bars + i * T.barGap, resultS: T.results + i * T.resultGap, good: r.good}));
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 720px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={120} />
        <AdCard t={t} />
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
              <div style={{position: 'absolute', left: 36, top: 30, fontSize: 46, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 36, top: 28, fontSize: 48, fontWeight: 800, fontVariantNumeric: 'tabular-nums',
                color: done ? (r.good ? C.green : C.red) : C.white}}>{done ? r.result : `$${Math.round(r.spend * clamp(p))}`}</div>
              <div style={{position: 'absolute', left: 36, top: 100, fontSize: 32, fontWeight: 700, color: done ? '#cfc7c1' : C.muted}}>{done ? r.tag : CONFIG.trackNote}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
              <div style={{position: 'absolute', right: 30, bottom: 16, width: 6, height: 56, borderRadius: 3, background: C.white, opacity: 0.55}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 150, top: 560, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.red, padding: '14px 26px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 190, fontWeight: 900, letterSpacing: -5, color: C.green, lineHeight: 1, marginTop: 10}}>{CONFIG.payoff.value}</div>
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
