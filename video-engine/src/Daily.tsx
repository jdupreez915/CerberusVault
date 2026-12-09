/**
 * DAILY VIDEO — 2026-12-09 · format B (maths breakdown) · Instagram Comment-to-DM Automation.
 * Idea (example figures): a post gets 200 "LINK" comments. Answering one by hand = 5+5+10+15+5 = 40 s.
 *   40 s × 200 = 8,000 s = 2 h 13 min for one post. Fix: keyword comment → DM with link → lead logged.
 * Timeline (s): 0 hook + comment stack · 1.2 tag · 2.5 step rows (3D bars) · 5.8 total · 7.0 punch-in multiply panel
 *               · 8.6 debate bubble · 10.4 payoff (3D ring) · 11.4 flow chips · 12.6 end card · 15.0 end.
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
  hook: ['Store owners', 'getting [“LINK”]', 'comments:'],
  comments: [
    {u: 'jess.k', c: 'LINK'}, {u: 'mo_builds', c: 'link pls 🙏'}, {u: 'tanya.r', c: 'LINK'}, {u: 'dee_shop', c: 'how much? LINK'},
    {u: 'kyle.m', c: 'LINK'}, {u: 'ana.v', c: 'LINK!!'}, {u: 'sam_t', c: 'need the link'},
  ],
  hookTag: {at: 1.2, text: 'each one = a DM by hand'},
  sub: 'answering ONE comment by hand',
  steps: [
    {label: 'Open the comment', s: 5}, {label: 'Copy your product link', s: 5}, {label: 'Find them in DMs', s: 10},
    {label: 'Type the message', s: 15}, {label: 'Log the lead', s: 5},
  ],
  total: {label: '= per comment', value: '40 s'},
  multiply: {a: '40 s', b: '200 comments', note: 'one post · example'},
  captions: [
    {at: 2.5, text: 'One [reply]'}, {at: 5.8, text: '[40 seconds]'}, {at: 7.0, text: 'Now [× 200]'},
    {at: 8.6, text: '[Hot] take:'}, {at: 10.4, text: 'Per [post]'},
  ],
  debate: 'Hand-replying 200 comments\nisn’t community. [It’s admin.]',
  payoff: {kicker: '200 “LINK” COMMENTS BY HAND', value: '2h 13m', formula: '40 s × 200 = 8,000 seconds', note: 'example · one post'},
  flow: ['comment “LINK”', 'DM with link', 'lead logged'],
  end: {line1: 'Let the keyword', line2: 'send the link.', product: 'Instagram Comment-to-DM Automation', pillSize: 29},
  t: {steps: 2.6, stepGap: 0.6, total: 5.8, mult: 7.0, debate: 8.6, payoff: 10.4, flow: 11.4, end: 12.6},
};
// --------------------------------------------------------

const ROW_TOP = 560; const ROW_H = 116; const ROW_GAP = 132; const TRACK_X = 106; const TRACK_W = 700;

/** Hook visual: a post's comment section filling with "LINK" — readable on frame 1, new comments pop every 0.3 s. */
const CommentStack: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const shown = Math.min(CONFIG.comments.length, 3 + Math.floor(t / 0.3));
  const count = Math.round(37 + (200 - 37) * easeOut(t / 2.0));
  const visible = CONFIG.comments.slice(0, shown).slice(-4);
  const tg = t >= CONFIG.hookTag.at ? backOut((t - CONFIG.hookTag.at) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 110, top: 540, width: 860, height: 560, borderRadius: 40, background: '#1c1918', border: `4px solid ${C.line}`, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 44, top: 34, right: 44, display: 'flex', justifyContent: 'space-between', fontSize: 34, fontWeight: 800, color: C.muted, letterSpacing: 2}}>
          <span>COMMENTS</span><span style={{color: C.red, fontVariantNumeric: 'tabular-nums'}}>💬 {count}</span>
        </div>
        {visible.map((c, i) => {
          const idx = CONFIG.comments.indexOf(c); const bornAt = idx < 3 ? -1 : (idx - 3) * 0.3;
          const p = bornAt < 0 ? 1 : backOut((t - bornAt) / 0.25);
          return (
            <div key={c.u} style={{position: 'absolute', left: 44, right: 44, top: 110 + i * 106, height: 90, display: 'flex', alignItems: 'center', gap: 22,
              transform: `translateX(${(1 - p) * 120}px)`, opacity: clamp(p)}}>
              <div style={{width: 68, height: 68, borderRadius: '50%', background: i % 2 ? '#5c5552' : '#3a3433', flexShrink: 0}} />
              <div><div style={{fontSize: 28, fontWeight: 700, color: C.muted}}>{c.u}</div>
                <div style={{fontSize: 44, fontWeight: 900, color: /link/i.test(c.c) ? C.white : C.white}}>{c.c}</div></div>
            </div>
          );
        })}
      </div>
      {t >= CONFIG.hookTag.at && (
        <div style={{position: 'absolute', left: 150, top: 1070, zIndex: 25, fontSize: 56, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{CONFIG.hookTag.text}</div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const multOn = t >= T.mult && t < T.debate + 0.2;
  const zoom = multOn && t < T.debate ? 1 + 0.06 * easeOut((t - T.mult) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const rowsOut = t >= T.mult ? easeOut((t - T.mult) / 0.35) : 0;
  const lanes3d: Lane3D[] = CONFIG.steps.map((s, i) => ({y: ROW_TOP + i * ROW_GAP + ROW_H - 26, fromX: TRACK_X, maxW: TRACK_W, value: s.s, scaleMax: 15,
    startS: T.steps + i * T.stepGap + 0.15, resultS: T.total, good: false}));
  const totalOn = t >= T.total;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={112} />
        <CommentStack t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 460, width: 900, fontSize: 40, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: (t >= 2.6 && t < T.mult ? clamp((t - 2.6) / 0.2) : 0)}}>{CONFIG.sub}</div>
        {t >= T.steps && rowsOut < 1 && CONFIG.steps.map((s, i) => {
          const st = T.steps + i * T.stepGap; if (t < st) return null;
          const inK = backOut((t - st) / 0.3); const p = easeOut((t - st - 0.15) / 0.6);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: ROW_TOP + i * ROW_GAP, width: 900, height: ROW_H, borderRadius: 24, zIndex: 5,
              background: C.panel, border: `3px solid ${totalOn ? '#3a2526' : C.line}`, opacity: (1 - rowsOut) * clamp((t - st) / 0.12),
              transform: `translateX(${(1 - inK) * 160 - rowsOut * 200}px)`}}>
              <div style={{position: 'absolute', left: 36, top: 14, fontSize: 42, fontWeight: 900, letterSpacing: -1}}>{s.label}</div>
              <div style={{position: 'absolute', right: 36, top: 14, fontSize: 46, fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: totalOn ? C.red : C.white}}>
                {Math.round(s.s * clamp(p))} s</div>
              <div style={{position: 'absolute', left: 36, width: TRACK_W, bottom: 16, height: 22, borderRadius: 11, background: '#262120'}} />
            </div>
          );
        })}
        {totalOn && rowsOut < 1 && (
          <div style={{position: 'absolute', left: 70, top: ROW_TOP + 5 * ROW_GAP + 6, width: 900, height: 130, borderRadius: 26, zIndex: 30, background: C.red,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', boxSizing: 'border-box',
            transform: `scale(${backOut((t - T.total) / 0.3)})`, opacity: 1 - rowsOut, boxShadow: '0 0 60px rgba(229,56,59,.45)'}}>
            <span style={{fontSize: 46, fontWeight: 800}}>{CONFIG.total.label}</span>
            <span style={{fontSize: 96, fontWeight: 900, letterSpacing: -3}}>{CONFIG.total.value}</span>
          </div>
        )}
        <Canvas3D zIndex={10} opacity={1 - rowsOut}>
          <Drifters />
          <Bars3D lanes={lanes3d.filter((l) => t >= l.startS)} />
        </Canvas3D>
        {multOn && (() => {
          const k = backOut((t - T.mult) / 0.35); const b2 = t >= T.mult + 0.5 ? backOut((t - T.mult - 0.5) / 0.3) : 0;
          return (
            <div style={{position: 'absolute', left: 70, top: 520, width: 900, height: 700, zIndex: 30, borderRadius: 36, background: C.panel, border: `4px solid ${C.line}`,
              textAlign: 'center', transform: `translateY(${(1 - k) * 300}px)`, opacity: clamp((t - T.mult) / 0.15)}}>
              <div style={{marginTop: 70, fontSize: 200, fontWeight: 900, letterSpacing: -6, lineHeight: 1}}>{CONFIG.multiply.a}</div>
              <div style={{fontSize: 120, fontWeight: 900, color: C.red, lineHeight: 1.1, transform: `scale(${b2})`}}>×</div>
              <div style={{fontSize: 110, fontWeight: 900, letterSpacing: -3, lineHeight: 1, transform: `scale(${b2})`}}>{CONFIG.multiply.b}</div>
              <div style={{marginTop: 34, fontSize: 36, fontWeight: 700, color: C.muted, letterSpacing: 2}}>{CONFIG.multiply.note.toUpperCase()}</div>
            </div>
          );
        })()}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={720} fromS={T.payoff + 0.1} toS={T.end} r={300} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 480, width: 900, height: 640, borderRadius: 36, background: 'rgba(31,17,18,.62)', border: `4px solid ${C.red}`,
            boxShadow: '0 0 80px rgba(229,56,59,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 3, color: C.red}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 200, fontWeight: 900, letterSpacing: -6, color: C.white, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 20}}>{CONFIG.payoff.formula}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: C.muted, marginTop: 8, letterSpacing: 2}}>{CONFIG.payoff.note.toUpperCase()}</div>
            {t >= T.flow && (
              <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 10, marginTop: 44}}>
                {CONFIG.flow.map((f, i) => {
                  const p = backOut((t - T.flow - i * 0.2) / 0.3); if (t < T.flow + i * 0.2) return null;
                  return (<div key={i} style={{display: 'flex', alignItems: 'center', gap: 10}}>
                    {i > 0 && <span style={{fontSize: 40, fontWeight: 900, color: C.green}}>→</span>}
                    <div style={{background: '#101a13', border: `3px solid ${C.green}`, borderRadius: 999, padding: '12px 18px', fontSize: 28, fontWeight: 800,
                      color: C.green, whiteSpace: 'nowrap', transform: `scale(${p})`}}>{f}</div></div>);
                })}
              </div>
            )}
            {t >= T.flow + 0.6 && <div style={{marginTop: 26, fontSize: 36, fontWeight: 800, color: C.green, opacity: clamp((t - T.flow - 0.6) / 0.2)}}>sent + logged for you, automatically</div>}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
