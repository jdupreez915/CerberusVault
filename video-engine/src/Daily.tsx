/**
 * DAILY VIDEO — 2026-12-03 · format B (maths breakdown) · Ad Creative Testing System.
 * Idea (example figures): one ad's 0–100 score broken into its funnel parts.
 *       HOOK 22/30 (31% watch 3 s) + HOLD 17/25 (18% watch half) + CLICK 7/25 (0.7% CTR) + CONVERT 16/20 (2.9% CVR) = 62 → ITERATE.
 * Timeline (s): 0 hook + score card · 0.3 punch-in · 1.2 "SCALE OR KILL?" tag · 2.4 parts slide in · 2.7/3.5/4.3/5.1 3D bars grow
 *               · 6.0 colour verdicts (click = red) · 6.8 punch-in + leak badge · 8.2 debate bubble · 10.4 payoff (ITERATE, 3D ring) · 12.6 end card · 15.0 end.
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
  hook: ['Store owners', 'testing ads:', 'where a [62]', 'comes from.'],
  card: {kicker: 'AD #3 · SCORE', value: 62, tagAt: 1.2, tag: 'SCALE OR KILL?'},
  parts: [
    {label: 'HOOK', metric: '31% watch past 3 s', pts: 22, max: 30, good: true},
    {label: 'HOLD', metric: '18% watch half', pts: 17, max: 25, good: true},
    {label: 'CLICK', metric: '0.7% CTR', pts: 7, max: 25, good: false},
    {label: 'CONVERT', metric: '2.9% buy after click', pts: 16, max: 20, good: true},
  ],
  focusRow: 2, badge: 'THE LEAK: THE CLICK',
  captions: [
    {at: 2.4, text: '[4] parts'}, {at: 6.0, text: 'One [weak] link'}, {at: 6.8, text: 'The [click] leaks'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.4, text: 'Don’t kill. [Fix.]'},
  ],
  debate: 'Killing an ad\nthat scores 62 is\n[lazy testing.]',
  payoff: {kicker: 'VERDICT · 62/100', value: 'ITERATE', formula: '22 + 17 + 7 + 16 = 62\nKeep the hook. Rework the CTA.', note: 'example · Ad Creative Testing System'},
  end: {line1: 'Don’t kill a 62.', line2: 'Fix the weak part.', product: 'Ad Creative Testing System', pillSize: 34},
  t: {rows: 2.4, bars: 2.7, barGap: 0.8, results: 6.0, resultGap: 0.15, focus: 6.8, debate: 8.2, payoff: 10.4, end: 12.6},
};
// --------------------------------------------------------

const TOP = [520, 730, 940, 1150]; const ROW_H = 196; const TRACK_X = 106; const TRACK_W = 828;

/** Hook visual: a big ad score card readable on frame 1 (62/100 with a part-filled bar); a "SCALE OR KILL?" tag pops in. */
const ScoreCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.15) / 0.25); if (out >= 1) return null;
  const k = CONFIG.card; const tg = t >= k.tagAt ? backOut((t - k.tagAt) / 0.3) : 0;
  const fill = 0.62 * (0.85 + 0.15 * easeOut(t / 0.5));
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 640, width: 860, height: 520, borderRadius: 40, background: '#1c1918', border: `4px solid ${C.red}`,
        boxShadow: '0 0 70px rgba(229,56,59,.3)'}}>
        <div style={{position: 'absolute', left: 48, top: 40, fontSize: 34, fontWeight: 800, letterSpacing: 3, color: C.muted}}>{k.kicker}</div>
        <div style={{position: 'absolute', left: 40, top: 80, display: 'flex', alignItems: 'baseline'}}>
          <div style={{fontSize: 270, fontWeight: 900, letterSpacing: -12, lineHeight: 1, color: C.white}}>{k.value}</div>
          <div style={{fontSize: 90, fontWeight: 900, color: C.muted, marginLeft: 10}}>/100</div>
        </div>
        <div style={{position: 'absolute', left: 48, right: 48, top: 400, height: 48, borderRadius: 24, background: '#2b2524', overflow: 'hidden'}}>
          <div style={{width: `${fill * 100}%`, height: '100%', borderRadius: 24, background: `linear-gradient(90deg, ${C.red}, #ff7a5c)`}} />
        </div>
      </div>
      {t >= k.tagAt && (
        <div style={{position: 'absolute', left: 420, top: 600, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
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
  const lanes3d: Lane3D[] = CONFIG.parts.map((r, i) => ({y: TOP[i] + ROW_H - 26 - 18, fromX: TRACK_X, maxW: TRACK_W, value: r.pts, scaleMax: r.max,
    startS: T.bars + i * T.barGap, resultS: T.results + i * T.resultGap, good: r.good}));
  // running total
  const total = CONFIG.parts.reduce((s, r, i) => s + r.pts * easeOut((t - (T.bars + i * T.barGap)) / 0.7), 0);
  const totalDone = t >= T.results;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 1040px' : '540px 900px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={100} outAtS={2.2} />
        <ScoreCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {rowsIn && t < T.payoff + 0.4 && (
          <div style={{position: 'absolute', left: 70, top: 330, width: 900, zIndex: 20, display: 'flex', alignItems: 'baseline', gap: 20,
            opacity: (1 - out) * clamp((t - T.rows) / 0.2)}}>
            <div style={{fontSize: 40, fontWeight: 700, color: '#b9b0aa'}}>{totalDone ? 'Ad score =' : 'Score so far:'}</div>
            <div style={{fontSize: 96, fontWeight: 900, letterSpacing: -3, fontVariantNumeric: 'tabular-nums', color: totalDone ? C.white : C.white,
              transform: `scale(${totalDone ? 1 + 0.18 * (1 - clamp((t - T.results) / 0.35)) : 1})`, transformOrigin: '0 70%'}}>
              {Math.round(total)}<span style={{fontSize: 52, color: C.muted}}>/100</span></div>
          </div>
        )}
        {rowsIn && CONFIG.parts.map((r, i) => {
          const inK = backOut((t - T.rows - i * 0.1) / 0.35);
          const st = T.bars + i * T.barGap, rt = T.results + i * T.resultGap, p = easeOut((t - st) / 0.7), done = t >= rt;
          const shake = done && !r.good ? Math.sin((t - rt) * 60) * 10 * (1 - clamp((t - rt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.focusRow ? 0.35 : 1;
          const col = done ? (r.good ? C.green : C.red) : C.white;
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: ROW_H, borderRadius: 28, zIndex: 5,
              background: done ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${done ? (r.good ? C.green : C.red) : C.line}`,
              boxShadow: done && !r.good ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(229,56,59,.45)` : 'none',
              opacity: (1 - out) * dim * clamp((t - T.rows - i * 0.1) / 0.15), transform: `translateX(${shake + (1 - inK) * 160}px) translateY(${out * 120}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 16, fontSize: 50, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', left: 36, top: 76, fontSize: 30, fontWeight: 700, color: done ? '#cfc7c1' : C.muted}}>{r.metric}</div>
              <div style={{position: 'absolute', right: 36, top: 20, fontSize: 60, fontWeight: 900, fontVariantNumeric: 'tabular-nums', color: col}}>
                {t < st ? '' : `+${Math.round(r.pts * p)}`}<span style={{fontSize: 34, color: C.muted}}>{t < st ? '' : `/${r.max}`}</span></div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 26, height: 36, borderRadius: 18, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={1 - out}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 300, top: 1108, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.red, padding: '14px 26px', borderRadius: 16,
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 160, fontWeight: 900, letterSpacing: -5, color: C.green, lineHeight: 1, marginTop: 10}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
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
