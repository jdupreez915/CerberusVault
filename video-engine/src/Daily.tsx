/**
 * DAILY VIDEO — 2026-12-13 · format C (product demo) · Instagram Comment-to-DM Automation.
 * Idea (example figures): the same "LINK" comment at 9:02 PM, two endings side by side (noob-vs-pro split pattern).
 *   BY HAND: you reply at 11:47 PM (2h 45m later) → "Seen", no reply.  AUTOMATED: keyword matched → DM with link at 9:02 PM (4 sec) → lead logged.
 * Timeline (s): 0 hook + two phones · 1.2 tag · 2.4 punch-in left (clock ticks) · 4.0 late DM · 4.6 seen badge
 *               · 5.0 punch-in right · 5.4 keyword chip · 5.5 3D plane flies · 5.9 DM · 6.8 sheet row + 3D block · 8.4 debate
 *               · 10.4 payoff (3D ring) · 11.4 chips · 12.6 end card · 15.0 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Drifters, PayoffRing} from './components/Lanes3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['Same [“LINK”] comment.', 'Two endings.'],
  hookTag: {at: 1.2, text: 'who gets the sale?'},
  comment: {user: 'maya.k', text: 'LINK 🙏', time: '9:02 PM'},
  left: {label: 'BY HAND', busy: 'you’re packing orders…', dm: 'hey! here’s the link 😊', sent: 'sent 11:47 PM', badge: 'Seen · no reply'},
  right: {label: 'AUTOMATED', chip: 'keyword “LINK” ✓', dm: 'here’s the link 👉 shop/…', sent: 'sent 9:02 PM · 4 sec', row: ['maya.k', 'LINK', '9:02'], rowOk: 'lead logged'},
  captions: [
    {at: 2.4, text: 'By [hand]:'}, {at: 3.9, text: '[2h 45m] later'}, {at: 5.0, text: '[Automated]:'}, {at: 6.7, text: 'Lead [logged]'},
    {at: 8.4, text: '[Hot] take:'}, {at: 10.4, text: 'Still [scrolling]'},
  ],
  debate: 'A link sent hours later\nis a link sent to\n[a stranger.]',
  payoff: {kicker: 'COMMENT → DM WITH LINK', value: '4 sec', formula: 'not 2h 45m', note: 'example timings'},
  flow: ['comment', 'DM + link', 'lead in sheet'],
  end: {line1: 'Reply in seconds,', line2: 'not hours.', product: 'Comment-to-DM Automation', pillSize: 40},
  t: {left: 2.4, clockEnd: 3.9, lateDm: 4.0, seen: 4.6, right: 5.0, chip: 5.4, plane: 5.45, dm: 5.9, row: 6.8, debate: 8.4, payoff: 10.4, flow: 11.4, end: 12.6},
};
// --------------------------------------------------------

const PANEL_TOP = 480; const PANEL_W = 430; const PANEL_H = 860; const LX = 70; const RX = 540;

const fmtClock = (mins: number) => { const h = Math.floor(mins / 60); const m = Math.floor(mins % 60); return `${((h - 1) % 12) + 1}:${String(m).padStart(2, '0')} PM`; };

const CommentCard: React.FC = () => (
  <div style={{position: 'absolute', left: 24, top: 96, width: PANEL_W - 48, height: 170, borderRadius: 26, background: '#221e1d', border: `2px solid ${C.line}`}}>
    <div style={{position: 'absolute', left: 22, top: 22, width: 60, height: 60, borderRadius: '50%', background: 'linear-gradient(135deg,#e5383b,#f2a65a)'}} />
    <div style={{position: 'absolute', left: 98, top: 20, fontSize: 28, fontWeight: 800}}>{CONFIG.comment.user} <span style={{color: C.muted, fontWeight: 600}}>· {CONFIG.comment.time}</span></div>
    <div style={{position: 'absolute', left: 98, top: 62, fontSize: 64, fontWeight: 900, letterSpacing: -1}}>{CONFIG.comment.text}</div>
  </div>
);

const DmBubble: React.FC<{text: string; sent: string; k: number; good: boolean}> = ({text, sent, k, good}) => (
  <div style={{position: 'absolute', left: 24, top: 470, width: PANEL_W - 48, transform: `scale(${0.6 + 0.4 * k})`, transformOrigin: '90% 0', opacity: clamp(k * 3)}}>
    <div style={{fontSize: 24, fontWeight: 800, color: C.muted, letterSpacing: 2, marginBottom: 8, textAlign: 'right'}}>YOUR DM</div>
    <div style={{marginLeft: 30, background: good ? '#1f6b3e' : '#3a3433', borderRadius: '30px 30px 8px 30px', padding: '20px 24px', fontSize: 34, fontWeight: 800, lineHeight: 1.15}}>{text}</div>
    <div style={{marginTop: 10, textAlign: 'right', fontSize: 28, fontWeight: 800, color: good ? C.green : C.red}}>{sent}</div>
  </div>
);

const Panel: React.FC<{side: 'L' | 'R'; t: number}> = ({side, t}) => {
  const T = CONFIG.t; const L = side === 'L';
  const focusL = t >= T.left && t < T.right; const focusR = t >= T.right && t < T.debate;
  const focused = L ? focusL : focusR; const other = L ? focusR : focusL;
  const fStart = L ? T.left : T.right;
  const fk = focused ? easeOut((t - fStart) / 0.3) : 0; const ok = other ? easeOut((t - (L ? T.right : T.left)) / 0.3) : 0;
  const scale = 1 + 0.07 * fk - 0.06 * ok; const dim = 1 - 0.65 * ok;
  const accent = L ? C.red : C.green;
  const x = L ? LX : RX;
  return (
    <div style={{position: 'absolute', left: x, top: PANEL_TOP, width: PANEL_W, height: PANEL_H, borderRadius: 40, background: C.panel, zIndex: focused ? 12 : 8,
      border: `4px solid ${focused ? accent : C.line}`, boxShadow: focused ? `0 0 70px ${L ? 'rgba(229,56,59,.35)' : 'rgba(94,227,143,.35)'}` : 'none',
      transform: `scale(${scale})`, transformOrigin: L ? '0% 40%' : '100% 40%', opacity: dim, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 24, top: 24, fontSize: 32, fontWeight: 900, letterSpacing: 3, color: C.bg, background: accent, borderRadius: 12, padding: '6px 16px'}}>{L ? CONFIG.left.label : CONFIG.right.label}</div>
      <CommentCard />
      {L ? (() => {
        // ticking clock 9:02 PM → 11:47 PM
        const p = easeOut((t - T.left) / (T.clockEnd - T.left - 0.1));
        const mins = 21 * 60 + 2 + 165 * p; const late = t >= T.clockEnd;
        return (<>
          <div style={{position: 'absolute', left: 24, top: 300, width: PANEL_W - 48, textAlign: 'center'}}>
            <div style={{fontSize: 84, fontWeight: 900, letterSpacing: -3, fontVariantNumeric: 'tabular-nums', color: late ? C.red : C.white,
              transform: `scale(${late ? 1 + 0.15 * (1 - clamp((t - T.clockEnd) / 0.3)) : 1})`}}>{fmtClock(mins)}</div>
            <div style={{fontSize: 28, fontWeight: 700, color: C.muted, marginTop: 4}}>{CONFIG.left.busy}</div>
          </div>
          {t >= T.lateDm && <DmBubble text={CONFIG.left.dm} sent={CONFIG.left.sent} k={backOut((t - T.lateDm) / 0.3)} good={false} />}
          {t >= T.seen && (
            <div style={{position: 'absolute', left: 24, top: 690, width: PANEL_W - 48, textAlign: 'center', fontSize: 40, fontWeight: 900, color: C.white,
              background: C.red, borderRadius: 18, padding: '16px 0', transform: `rotate(-3deg) scale(${backOut((t - T.seen) / 0.3)})`}}>{CONFIG.left.badge}</div>)}
        </>);
      })() : (<>
        {t >= T.chip && (
          <div style={{position: 'absolute', left: 24, top: 320, width: PANEL_W - 48, textAlign: 'center'}}>
            <span style={{display: 'inline-block', fontSize: 34, fontWeight: 900, color: C.green, border: `3px solid ${C.green}`, borderRadius: 999, padding: '10px 24px',
              background: '#101a13', transform: `scale(${backOut((t - T.chip) / 0.3)})`}}>{CONFIG.right.chip}</span>
          </div>)}
        {t >= T.dm && <DmBubble text={CONFIG.right.dm} sent={CONFIG.right.sent} k={backOut((t - T.dm) / 0.3)} good />}
        {t >= T.row && (() => {
          const k = backOut((t - T.row) / 0.35);
          return (
            <div style={{position: 'absolute', left: 24, top: 680, width: PANEL_W - 48, transform: `translateY(${(1 - k) * 120}px)`, opacity: clamp((t - T.row) / 0.12)}}>
              <div style={{fontSize: 24, fontWeight: 800, color: C.muted, letterSpacing: 2, marginBottom: 8}}>LEADS SHEET</div>
              <div style={{display: 'flex', background: C.white, color: C.bg, borderRadius: 14, overflow: 'hidden', fontSize: 28, fontWeight: 800}}>
                {CONFIG.right.row.map((c, i) => <div key={i} style={{padding: '14px 12px', borderRight: '2px solid #cfc7c1', whiteSpace: 'nowrap'}}>{c}</div>)}
                <div style={{padding: '14px 12px', color: '#1c9a4f', whiteSpace: 'nowrap', flex: 1, textAlign: 'center'}}>✓</div>
              </div>
              <div style={{marginTop: 10, fontSize: 30, fontWeight: 900, color: C.green, textAlign: 'center'}}>{CONFIG.right.rowOk}</div>
            </div>);
        })()}
      </>)}
    </div>
  );
};

const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];

/** 3D paper plane (a flattened cone) flying from the comment to the DM on the AUTOMATED side, then a 3D block dropping into the sheet. */
const Plane3D: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; const out: React.ReactNode[] = [];
  if (t >= T.plane && t < T.dm) {
    const p = easeOut((t - T.plane) / (T.dm - T.plane));
    const x = 900 - 260 * p + 120 * Math.sin(p * Math.PI); const y = 700 + 330 * p - 40 * Math.sin(p * Math.PI);
    const [X, Y] = px(x, y);
    out.push(<mesh key="plane" position={[X, Y, 200]} rotation={[0.6, t * 9, -1.2 + 2 * p]} scale={[1, 1.6, 0.35]}>
      <coneGeometry args={[46, 110, 3]} />
      <meshStandardMaterial color={C.green} emissive={C.green} emissiveIntensity={0.35} flatShading metalness={0.2} roughness={0.4} />
    </mesh>);
  }
  if (t >= T.row && t < T.debate) {
    const p = backOut((t - T.row) / 0.45); const [X, Y] = px(930, 1180 - 260 * (1 - p));
    out.push(<mesh key="block" position={[X, Y, 200]} rotation={[0.5, 0.7 + (t - T.row) * 1.6, 0.2]} scale={p}>
      <boxGeometry args={[70, 70, 70]} />
      <meshStandardMaterial color={C.green} emissive={C.green} emissiveIntensity={0.3} metalness={0.4} roughness={0.25} />
    </mesh>);
  }
  return <>{out}</>;
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const zoom = t < 2.4 ? 1 + 0.03 * easeOut(t / 2.2) : 1;
  const panelsOut = t >= T.payoff ? easeOut((t - T.payoff) / 0.3) : 0;
  const tg = t >= CONFIG.hookTag.at ? backOut((t - CONFIG.hookTag.at) / 0.3) : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 800px'}}>
        <Canvas3D zIndex={2}><Drifters /></Canvas3D>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={84} top={160} />
        {t >= CONFIG.hookTag.at && t < 2.4 && (
          <div style={{position: 'absolute', left: 470, top: 372, zIndex: 45, fontSize: 44, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
            borderRadius: 18, padding: '8px 24px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)',
            opacity: 1 - clamp((t - 2.2) / 0.2)}}>{CONFIG.hookTag.text}</div>
        )}
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        {panelsOut < 1 && (
          <div style={{position: 'absolute', inset: 0, opacity: 1 - panelsOut, transform: `translateY(${panelsOut * 120}px)`}}>
            <Panel side="L" t={t} />
            <Panel side="R" t={t} />
            {t < T.left && (
              <div style={{position: 'absolute', left: 505, top: 860, width: 70, height: 70, borderRadius: '50%', background: C.bg, border: `3px solid ${C.line}`, zIndex: 14,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 900, color: C.muted}}>VS</div>
            )}
          </div>
        )}
        <Canvas3D zIndex={20}><Plane3D t={t} /></Canvas3D>
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={720} fromS={T.payoff + 0.1} toS={T.end} r={300} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 480, width: 900, height: 640, borderRadius: 36, background: 'rgba(16,26,19,.8)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 38, fontWeight: 800, letterSpacing: 3, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 200, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 44, fontWeight: 800, color: '#cfc7c1', marginTop: 20, textDecoration: `line-through ${C.red} 5px`}}>{CONFIG.payoff.formula}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: C.muted, marginTop: 8, letterSpacing: 2}}>{CONFIG.payoff.note.toUpperCase()}</div>
            {t >= T.flow && (
              <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginTop: 44}}>
                {CONFIG.flow.map((f, i) => {
                  if (t < T.flow + i * 0.25) return null; const p = backOut((t - T.flow - i * 0.25) / 0.3);
                  return (<div key={i} style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    {i > 0 && <span style={{fontSize: 40, fontWeight: 900, color: C.green}}>→</span>}
                    <div style={{background: '#101a13', border: `3px solid ${C.green}`, borderRadius: 999, padding: '12px 22px', fontSize: 32, fontWeight: 800,
                      color: C.green, whiteSpace: 'nowrap', transform: `scale(${p})`}}>{f}</div></div>);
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
