/**
 * DAILY VIDEO — 2026-12-16 · format C (product demo) · Ad Creative Testing System.
 * Idea: an ad that "isn't working" is usually one broken part, not four. The tool scores each funnel stage
 *       (Hook 82 · Body 71 · Click 23 · Buy 76), overall 54/100 → ITERATE: keep the hook and body, rewrite the click (CTA + offer line).
 *       All numbers are example figures.
 * Timeline (s): 0 answer-first hook + 4-part strip + ITERATE badge · 2.5 strip morphs into a 2x2 grid · 3.2–5.3 parts scored (3D columns)
 *               · 5.8 leak found (click punch-in, KEEP stamps) · 6.9 grid → strip, 3D gauge → 54 ITERATE · 9.2 debate bubble
 *               · 11.2 payoff "1 of 4" + 3D ring + checklist · 13.2 end card · 15.7 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Drifters} from './components/Lanes3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15.7;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  hook: ['Verdict: [ITERATE.]', 'Keep the hook.', 'Fix the click.'],
  parts: [
    {label: 'Hook', score: 82, metric: 'thumb-stop 38%', good: true},
    {label: 'Body', score: 71, metric: 'hold rate 31%', good: true},
    {label: 'Click', score: 23, metric: 'CTR 0.6%', good: false},
    {label: 'Buy', score: 76, metric: 'conv. 3.1%', good: true},
  ],
  overall: 54, verdict: 'ITERATE', fix: 'Rewrite the CTA + offer line.', keep: 'Keep everything else.',
  captions: [
    {at: 2.5, text: 'Which part [broke]?'}, {at: 3.2, text: 'Score each [part]'}, {at: 5.8, text: 'Found the [leak]'},
    {at: 6.9, text: 'Verdict: [54]'}, {at: 9.2, text: '[Hot] take:'}, {at: 11.2, text: 'Fix [one] part'},
  ],
  debate: 'Scrapping a whole ad\nto fix [one weak part]\nis wasted work.',
  payoff: {kicker: 'PARTS TO REWRITE', big: '1 of 4', rows: [
    {n: 'Hook', a: 'keep', good: true}, {n: 'Body', a: 'keep', good: true}, {n: 'Click', a: 'rewrite CTA', good: false}, {n: 'Buy', a: 'keep', good: true}]},
  end: {line1: 'Find the broken part.', line2: 'Fix only that.', product: 'Ad Creative Testing System', pillSize: 38},
  t: {grid: 2.5, score: 3.2, gap: 0.7, leak: 5.8, verdict: 6.9, debate: 9.2, payoff: 11.2, end: 13.2},
};
// --------------------------------------------------------

const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];
type Box = {x: number; y: number; w: number; h: number};
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const lerpBox = (a: Box, b: Box, k: number): Box => ({x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k), w: lerp(a.w, b.w, k), h: lerp(a.h, b.h, k)});
const strip = (i: number, y: number, h: number): Box => ({x: 70 + i * 230, y, w: 210, h});
const grid = (i: number): Box => ({x: 70 + (i % 2) * 470, y: 470 + Math.floor(i / 2) * 400, w: 430, h: 360});

/** 3D column inside a grid tile, rising to the part's score. */
const Column3D: React.FC<{b: Box; score: number; fromS: number; leakS: number; good: boolean}> = ({b, score, fromS, leakS, good}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  if (t < fromS) return null;
  const p = easeOut((t - fromS) / 0.6); const hgt = Math.max(2, 230 * (score / 100) * p);
  const done = t >= leakS; const color = done ? (good ? C.green : C.red) : C.white;
  const [x, y] = px(b.x + b.w - 70, b.y + b.h - 40 - hgt / 2);
  return (
    <mesh position={[x, y, 40]} rotation={[0.25, -0.5 + 0.15 * Math.sin(t * 1.4 + b.x), 0]}>
      <boxGeometry args={[56, hgt, 56]} />
      <meshStandardMaterial color={color} emissive={done ? color : '#000000'} emissiveIntensity={done ? 0.3 : 0} metalness={0.3} roughness={0.3} />
    </mesh>
  );
};

/** 3D score gauge: dim full track + coloured arc that fills to `score`, gently tilting. */
const Gauge3D: React.FC<{cx: number; cy: number; score: number; fromS: number; color: string; r?: number}> = ({cx, cy, score, fromS, color, r = 230}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  const p = easeOut((t - fromS) / 1.0);
  const arc = Math.max(0.01, (Math.PI * 2 * score / 100) * p);
  const [x, y] = px(cx, cy); const tilt: [number, number, number] = [0.3 * Math.sin(t * 1.1), 0.26 * Math.cos(t * 0.9), 0];
  return (
    <group position={[x, y, -60]} rotation={tilt} scale={backOut((t - fromS + 0.1) / 0.4)}>
      <mesh><torusGeometry args={[r, 24, 20, 120]} /><meshStandardMaterial color="#2a2524" metalness={0.2} roughness={0.6} /></mesh>
      <mesh rotation={[0, 0, Math.PI / 2 - arc]} position={[0, 0, 8]}>
        <torusGeometry args={[r, 34, 24, 160, arc]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} metalness={0.4} roughness={0.25} />
      </mesh>
    </group>
  );
};

/** Green 3D halo lying behind the payoff number: a tilted torus that wobbles and pops in (frame-driven). */
const Halo3D: React.FC<{cx: number; cy: number; fromS: number; r?: number}> = ({cx, cy, fromS, r = 370}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps;
  if (t < fromS) return null;
  const [x, y] = px(cx, cy);
  return (<group position={[x, y, -150]} rotation={[1.3 + 0.08 * Math.sin(t * 2.2), 0.18 * Math.sin(t * 1.6), 0]} scale={backOut((t - fromS) / 0.45)}>
    <mesh><torusGeometry args={[r, 16, 24, 120]} /><meshStandardMaterial color={C.green} emissive={C.green} emissiveIntensity={0.4} metalness={0.5} roughness={0.2} /></mesh>
    {[0, 1, 2, 3, 4, 5].map((i) => { const a = t * 1.8 + (i * Math.PI) / 3;
      return <mesh key={i} position={[Math.cos(a) * r, Math.sin(a) * r, 0]} rotation={[t + i, t * 1.3, 0]}><octahedronGeometry args={[26, 0]} />
        <meshStandardMaterial color={C.white} flatShading /></mesh>; })}
  </group>);
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const kGrid = easeOut((t - T.grid) / 0.5);          // strip → grid
  const kBack = easeOut((t - T.verdict) / 0.5);       // grid → top strip
  const leak = t >= T.leak; const inVerdict = t >= T.verdict;
  const boxes = CONFIG.parts.map((_, i) => lerpBox(lerpBox(strip(i, 640, 260), grid(i), kGrid), strip(i, 430, 190), kBack));
  const big = kGrid * (1 - kBack); // how "grid-like" the tiles are (content switch)
  const leakPunch = leak && t < T.verdict ? 1 + 0.07 * Math.sin(clamp((t - T.leak) / 0.5) * Math.PI) : 1;
  const gFrom = T.verdict + 0.4;
  const shown = Math.round(CONFIG.overall * easeOut((t - gFrom) / 1.0));
  const vK = backOut((t - gFrom - 1.0) / 0.3);
  const camPunch = t >= T.grid && t < T.grid + 0.6 ? 1 + 0.035 * Math.sin(clamp((t - T.grid) / 0.6) * Math.PI) : 1;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${camPunch})`, transformOrigin: '540px 860px'}}>
        <ExampleLabel dim={t >= T.debate && t < T.payoff} />
        <Canvas3D zIndex={1}><Drifters /></Canvas3D>
        <Hook lines={CONFIG.hook} size={110} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />

        {/* The four parts of the ad: strip (hook) → 2x2 grid (scoring) → top strip (verdict) */}
        {t < T.debate && CONFIG.parts.map((p, i) => {
          const b = boxes[i];
          const st = T.score + i * T.gap; const scored = t >= st;
          const num = Math.round(p.score * easeOut((t - st) / 0.6));
          const hookPhase = t < T.grid; // answer-first: statuses shown from frame 1
          const showStatus = hookPhase || leak;
          const bad = !p.good && showStatus;
          const isLeak = !p.good && leak && !inVerdict;
          const dim = leak && !inVerdict && p.good ? 0.55 : 1;
          return (
            <div key={i} style={{position: 'absolute', left: b.x, top: b.y, width: b.w, height: b.h, borderRadius: 28, zIndex: isLeak ? 24 : 20,
              background: bad ? '#1f1112' : C.panel, border: `4px solid ${bad ? C.red : showStatus && p.good && (leak || hookPhase) ? '#2f4a37' : C.line}`,
              boxShadow: bad ? '0 0 60px rgba(229,56,59,.4)' : 'none', opacity: dim * (hookPhase ? 1 : 1),
              transform: `scale(${isLeak ? leakPunch : 1})`, overflow: 'hidden'}}>
              {/* small content (strip modes) */}
              <div style={{position: 'absolute', inset: 0, opacity: 1 - big, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                <div style={{fontSize: 24, fontWeight: 800, color: C.muted, letterSpacing: 2}}>PART {i + 1}</div>
                <div style={{fontSize: 46, fontWeight: 900}}>{p.label}</div>
                <div style={{fontSize: 56, fontWeight: 900, color: p.good ? C.green : C.red, transform: `scale(${hookPhase ? backOut((t - 0.15 - i * 0.08) / 0.3) : 1})`}}>
                  {p.good ? '✓' : '✗'}</div>
              </div>
              {/* big content (grid) */}
              <div style={{position: 'absolute', inset: 0, opacity: big}}>
                <div style={{position: 'absolute', left: 30, top: 22, fontSize: 46, fontWeight: 900}}>{p.label}</div>
                <div style={{position: 'absolute', left: 30, top: 82, fontSize: 128, fontWeight: 900, letterSpacing: -5, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
                  color: leak ? (p.good ? C.green : C.red) : C.white, opacity: scored ? 1 : 0.25}}>{scored ? num : '—'}</div>
                <div style={{position: 'absolute', left: 30, top: 222, fontSize: 32, fontWeight: 700, color: '#b9b0aa', opacity: scored ? clamp((t - st - 0.3) / 0.2) : 0}}>{p.metric}</div>
                {leak && <div style={{position: 'absolute', left: 30, top: 282, fontSize: 32, fontWeight: 900, letterSpacing: 2, padding: '6px 18px', borderRadius: 12,
                  background: p.good ? '#173322' : C.red, color: p.good ? C.green : C.white, transform: `scale(${backOut((t - T.leak - i * 0.06) / 0.3)})`, transformOrigin: '0 50%'}}>
                  {p.good ? '✓ KEEP' : '✗ FIX THIS'}</div>}
              </div>
            </div>
          );
        })}

        {/* Hook phase: verdict badge under the strip (answer first) */}
        {t < T.grid + 0.2 && (
          <div style={{position: 'absolute', left: 0, width: 1080, top: 960, textAlign: 'center', zIndex: 25, opacity: 1 - clamp((t - T.grid) / 0.2)}}>
            <span style={{display: 'inline-block', background: C.white, color: C.bg, fontSize: 64, fontWeight: 900, letterSpacing: 2, padding: '12px 40px', borderRadius: 20,
              transform: `rotate(-3deg) scale(${t < 0.05 ? 1 : 1 + 0.12 * (1 - clamp((t - 0.05) / 0.3))})`}}>ITERATE · 54/100</span>
            <div style={{fontSize: 38, fontWeight: 800, color: '#b9b0aa', marginTop: 26}}>3 parts work. 1 doesn’t.</div>
          </div>
        )}

        {/* 3D columns while in the grid */}
        {t >= T.score && t < T.verdict + 0.3 && (
          <Canvas3D zIndex={22} opacity={1 - kBack}>
            {CONFIG.parts.map((p, i) => <Column3D key={i} b={boxes[i]} score={p.score} fromS={T.score + i * T.gap} leakS={T.leak} good={p.good} />)}
          </Canvas3D>
        )}

        {/* Leak callout */}
        {leak && t < T.verdict && (
          <div style={{position: 'absolute', left: 0, width: 1080, top: 1290, textAlign: 'center', zIndex: 30}}>
            <span style={{display: 'inline-block', background: C.red, color: C.white, fontSize: 46, fontWeight: 900, padding: '14px 30px', borderRadius: 18,
              transform: `scale(${backOut((t - T.leak - 0.2) / 0.3)})`}}>leak: people watch, then don’t click</span>
          </div>
        )}

        {/* Verdict: 3D gauge + score + stamp */}
        {inVerdict && t < T.debate && (<>
          <Canvas3D zIndex={12}><Gauge3D cx={540} cy={880} score={CONFIG.overall} fromS={gFrom} color={C.red} /></Canvas3D>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 775, textAlign: 'center', zIndex: 24, opacity: clamp((t - gFrom) / 0.15)}}>
            <div style={{fontSize: 180, fontWeight: 900, letterSpacing: -7, lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{shown}</div>
            <div style={{fontSize: 38, fontWeight: 800, color: C.muted, marginTop: 2}}>/ 100 overall</div>
          </div>
          {t >= gFrom + 1.0 && (
            <div style={{position: 'absolute', left: 0, width: 1080, top: 1150, textAlign: 'center', zIndex: 26}}>
              <div style={{display: 'inline-block', background: C.white, color: C.bg, fontSize: 84, fontWeight: 900, letterSpacing: 2, padding: '10px 46px', borderRadius: 22,
                transform: `rotate(-3deg) scale(${1.6 - 0.6 * vK})`, opacity: clamp((t - gFrom - 1.0) / 0.08)}}>{CONFIG.verdict}</div>
              <div style={{fontSize: 42, fontWeight: 900, color: C.white, marginTop: 28, opacity: clamp((t - gFrom - 1.3) / 0.2)}}>{CONFIG.fix}</div>
              <div style={{fontSize: 38, fontWeight: 700, color: '#b9b0aa', marginTop: 8, opacity: clamp((t - gFrom - 1.5) / 0.2)}}>{CONFIG.keep}</div>
            </div>
          )}
        </>)}

        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />

        {/* Payoff: 1 of 4 + ring + checklist */}
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><Halo3D cx={540} cy={665} fromS={T.payoff + 0.1} /></Canvas3D>
          <div style={{position: 'absolute', left: 0, width: 1080, top: 330, textAlign: 'center', zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.15)}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{marginTop: 40, fontSize: 190, fontWeight: 900, letterSpacing: -7, lineHeight: 1.05, color: C.green, textShadow: '0 0 40px rgba(94,227,143,.45)',
              transform: `scale(${0.8 + 0.2 * backOut((t - T.payoff - 0.1) / 0.35)})`}}>{CONFIG.payoff.big}</div>
          </div>
          {CONFIG.payoff.rows.map((r, i) => {
            const at = T.payoff + 0.4 + i * 0.22; if (t < at) return null;
            const k = backOut((t - at) / 0.3);
            return (
              <div key={i} style={{position: 'absolute', left: 110, top: 900 + i * 108, width: 860, height: 92, borderRadius: 20, zIndex: 30, display: 'flex', alignItems: 'center',
                padding: '0 34px', background: r.good ? C.panel : '#1f1112', border: `3px solid ${r.good ? C.line : C.red}`, opacity: clamp((t - at) / 0.1),
                transform: `translateX(${(1 - k) * 120}px)`}}>
                <div style={{fontSize: 46, fontWeight: 900}}>{r.n}</div>
                <div style={{marginLeft: 'auto', fontSize: 42, fontWeight: 900, color: r.good ? C.green : C.red}}>{r.good ? '✓ ' : '✎ '}{r.a}</div>
              </div>
            );
          })}
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
