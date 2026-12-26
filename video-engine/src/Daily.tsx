/**
 * DAILY VIDEO — 2026-12-26 · format A (three rows) · Ad Creative Testing System.
 * Idea (example figures): three ways to test creatives, scored 0–100. 10 brand-new ads → best 52 and no idea why ✗ ·
 *   1 ad never touched → fatigues to 38 ✗ · same body, 3 new hooks → 41 / 58 / 79, hook C = SCALE ✓. Change one thing per test.
 * Trend borrowed: "noob vs pro" side-by-side versus comparison (@dropship 11x, @buildyourstoreapp split-screen contrast 9x)
 *   — vidIQ IG/TikTok outliers, last 30 days.
 * Timeline (s): 0 hook + "new ad" chips popping · 2.4 caption · 2.7 3D bars grow · 5.0 verdicts · 6.6 punch-in lane 1 + badge
 *               · 8.2 debate bubble · 10.2 payoff 79 (3D ring) · 11.0 hook A/B/C chips · 12.6 end card · 15.0 end.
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
const TOTAL = 100; // bar scale: ad score 0–100
const CONFIG = {
  showExampleLabel: true,
  hook: ['Stop testing', '[10 new ads.]', 'Test this instead.'],
  chips: ['new ad #1', '#2', '#3', '#4', '#5', '… #10'],
  rows: [
    {label: '10 BRAND-NEW ADS', value: 52, count: 52, result: '✗ 52', good: false, tag: 'best of 10 · everything changed · why?'},
    {label: '1 AD, NEVER TOUCHED', value: 38, count: 38, result: '✗ 38', good: false, tag: 'week 3 · fatigue · score sliding'},
    {label: '1 BODY · 3 NEW HOOKS', value: 79, count: 79, result: '✓ 79', good: true, tag: 'hook C wins · you know exactly why'},
  ],
  trackNote: 'best ad score · 0–100 · example',
  focusRow: 0, badge: '10 CHANGES · 0 LESSONS',
  captions: [
    {at: 2.4, text: '[3] ways to test'}, {at: 5.0, text: 'Two [fail]'}, {at: 6.6, text: 'What [won?]'},
    {at: 8.2, text: '[Hot] take:'}, {at: 10.2, text: 'Change [one] thing'},
  ],
  debate: 'Ten random ads isn’t a test.\n[It’s a lottery.]',
  payoff: {kicker: 'SAME BODY · NEW HOOK · EXAMPLE', value: '79', formula: 'only the hook changed,\nso you know what won', note: ''},
  flow: ['A · 41 KILL', 'B · 58 ITERATE', 'C · 79 SCALE'],
  end: {line1: 'Change one thing.', line2: 'Score every ad.', product: 'Ad Creative Testing System', pillSize: 36},
  t: {bars: 2.7, barGap: 0.6, results: 5.0, resultGap: 0.35, focus: 6.6, debate: 8.2, payoff: 10.2, flow: 11.0, end: 12.6},
};
// --------------------------------------------------------

const TOP = [630, 870, 1110]; const LANE_H = 220; const TRACK_X = 106; const TRACK_W = 828;

/** Hook visual: "new ad" chips popping in under the hook from frame 1 (first 3 already there). */
const AdChips: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.25); if (out >= 1) return null;
  const pos = [[70, 478], [320, 492], [560, 474], [770, 500], [190, 552], [480, 548]];
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      {CONFIG.chips.map((c, k) => {
        const born = k < 3 ? -1 : 0.25 + (k - 3) * 0.35; const p = k < 3 ? 1 : backOut((t - born) / 0.25); if (t < born) return null;
        const [x, y] = pos[k];
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12, background: C.white, color: C.bg,
            borderRadius: 999, padding: '8px 22px 8px 8px', fontSize: 32, fontWeight: 900, whiteSpace: 'nowrap', boxShadow: '0 12px 30px rgba(0,0,0,.5)',
            transform: `scale(${0.6 + 0.4 * p}) rotate(${k % 2 ? 3 : -3}deg)`, opacity: clamp(p * 1.5)}}>
            <div style={{width: 40, height: 40, borderRadius: '50%', background: ['#b5773f', '#5b7fd1', '#c94f7c', '#3f9e74', '#8a63c9', '#d08a2e'][k]}} />{c}
          </div>);
      })}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate;
  const zoom = focus ? 1 + 0.08 * easeOut((t - T.focus) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.3) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const lanes3d: Lane3D[] = CONFIG.rows.map((r, i) => ({y: TOP[i] + LANE_H - 44, fromX: TRACK_X, maxW: TRACK_W, value: r.value, scaleMax: TOTAL,
    startS: T.bars + i * T.barGap, resultS: T.results + i * T.resultGap, good: r.good}));
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 740px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={96} top={135} />
        <AdChips t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {CONFIG.rows.map((r, i) => {
          const st = T.bars + i * T.barGap, rt = T.results + i * T.resultGap, p = easeOut((t - st) / 0.7), done = t >= rt;
          const shake = done && !r.good ? Math.sin((t - rt) * 60) * 10 * (1 - clamp((t - rt) / 0.35)) : 0;
          const dim = focus && i !== CONFIG.focusRow ? 0.35 : 1;
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: LANE_H, borderRadius: 28, zIndex: 5,
              background: done ? (r.good ? '#101a13' : '#1f1112') : C.panel, border: `3px solid ${done ? (r.good ? C.green : C.red) : C.line}`,
              boxShadow: done && r.good ? `0 0 ${40 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.45)` : 'none',
              opacity: (1 - out) * dim, transform: `translateX(${shake}px) translateY(${out * 120}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 30, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 36, top: 28, fontSize: 50, fontWeight: 800, fontVariantNumeric: 'tabular-nums',
                color: done ? (r.good ? C.green : C.red) : C.white}}>{done ? r.result : t >= st ? `${Math.round(r.count * clamp(p))}` : '—'}</div>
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
          <div style={{position: 'absolute', left: 120, top: 548, zIndex: 30, fontSize: 44, fontWeight: 900, background: C.red, padding: '14px 26px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-3deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)'}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={860} fromS={T.payoff + 0.1} toS={T.end} r={360} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 540, width: 900, height: 640, borderRadius: 36, background: 'rgba(16,26,19,.86)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 50, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2), boxSizing: 'border-box',
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 40, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 190, fontWeight: 900, letterSpacing: -5, color: C.green, lineHeight: 1, marginTop: 10}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 22, whiteSpace: 'pre-line', lineHeight: 1.3}}>{CONFIG.payoff.formula}</div>
            {t >= T.flow && (
              <div style={{display: 'flex', justifyContent: 'center', gap: 12, marginTop: 34}}>
                {CONFIG.flow.map((f, k) => {
                  const s = backOut((t - T.flow - k * 0.22) / 0.3); if (t < T.flow + k * 0.22) return null;
                  return (<div key={k} style={{display: 'flex', alignItems: 'center', gap: 14}}>
                    
                    <div style={{background: '#0a0909', border: `3px solid ${C.green}`, borderRadius: 999, padding: '12px 22px', fontSize: 30, fontWeight: 800,
                      color: k === 2 ? C.bg : C.white, ...(k === 2 ? {background: C.green} : {}), transform: `scale(${s})`, whiteSpace: 'nowrap'}}>{f}</div>
                  </div>);
                })}
              </div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
