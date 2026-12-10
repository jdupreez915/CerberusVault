/**
 * DAILY VIDEO — 2026-12-10 · format C (product demo) · Influencer & UGC Outreach CRM.
 * Idea: a lazy "hey babe collab?" DM gets left on seen. The CRM's message builder picks a template, fills name / reason /
 *   offer / code, builds a 4-line pitch, then logs the creator into the follow-up queue (overdue first) with a Day-3 follow-up.
 * Timeline (s): 0 hook + seen DM · 1.2 seen stamp · 2.5 callouts · 4.6 builder panel (punch-in) · 6.9 message builds
 *               · 9.0 debate bubble · 10.8 payoff: queue + 3D envelope/ring · 12.6 end card · 15.0 end.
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
  hook: ['Your creator DM,', 'left on [seen].'],
  badDm: 'hey babe 😍 love ur content!! collab?',
  seen: 'Seen · 4 days ago',
  stamp: 'NO REPLY',
  callouts: [{at: 2.7, text: 'no name', x: 120, y: 980}, {at: 3.1, text: 'no reason', x: 400, y: 1050}, {at: 3.5, text: 'no offer', x: 700, y: 980}],
  builder: {
    title: 'MESSAGE BUILDER',
    template: 'Template 3 of 10 · First pitch',
    fields: [
      {k: 'Creator', v: 'Mia · @mia.makes'}, {k: 'Why her', v: 'your desk-setup reel'},
      {k: 'Offer', v: '$150 + product (example)'}, {k: 'Code', v: 'MIA10'},
    ],
  },
  message: [
    'Hi Mia, loved your desk-setup reel.',
    'Our lamp fits that exact look.',
    'Offer: $150 + the lamp for 1 video.',
    'Your code: MIA10. Free Thursday?',
  ],
  captions: [
    {at: 2.5, text: 'What’s [missing]?'}, {at: 4.6, text: 'Pick a [template]'}, {at: 6.9, text: 'Message [built]'},
    {at: 9.0, text: '[Hot] take:'}, {at: 10.8, text: 'Now [logged]'},
  ],
  debate: '“Collab?” isn’t a pitch.\n[It’s homework for\nthe creator.]',
  queue: [
    {name: 'Jay · @jaycooks', note: 'follow-up 2 days overdue', tone: 'bad'},
    {name: 'Rosa · @rosa.ugc', note: 'reply due today', tone: 'mid'},
    {name: 'Mia · @mia.makes', note: 'pitch sent · follow up Day 3', tone: 'good'},
  ],
  end: {line1: 'Name. Reason. Offer.', line2: 'Then follow up.', product: 'Influencer & UGC Outreach CRM', pillSize: 32},
  t: {callouts: 2.5, builder: 4.6, fieldGap: 0.4, message: 6.9, lineGap: 0.45, debate: 9.0, payoff: 10.8, end: 12.6},
};
// --------------------------------------------------------

const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];

/** 3D hero: a low-poly envelope that flies from the message panel up and away when the pitch is sent. */
const Envelope3D: React.FC<{fromS: number}> = ({fromS}) => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const k = (t - fromS) / 1.4;
  if (k < 0 || k > 1) return null;
  const e = easeOut(k); const [x, y] = px(120 + 860 * e, 1520 - 120 * e - 200 * Math.sin(Math.PI * e));
  const s = 1.1 - 0.6 * e;
  return (
    <group position={[x, y, 120]} rotation={[0.5 - 0.3 * e, -0.6 + 1.6 * e, 0.3 - 0.5 * e]} scale={s}>
      <mesh><boxGeometry args={[220, 140, 16]} /><meshStandardMaterial color={C.white} metalness={0.1} roughness={0.5} /></mesh>
      <mesh position={[0, 26, 10]} rotation={[0, 0, Math.PI / 4]} scale={[1, 1, 1]}>
        <boxGeometry args={[110, 110, 4]} /><meshStandardMaterial color={C.red} metalness={0.2} roughness={0.4} />
      </mesh>
    </group>
  );
};

/** Hook visual: a DM thread with a lazy pitch, "Seen" under it, then a red NO REPLY stamp. Readable on frame 1. */
const SeenThread: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - (CONFIG.t.builder - 0.2)) / 0.3); if (out >= 1) return null;
  const st = t >= 1.2 ? backOut((t - 1.2) / 0.3) : 0;
  const dots = t < 1.2 ? Math.floor(t * 4) % 4 : 0;
  const strike = t >= 3.9 ? easeOut((t - 3.9) / 0.35) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out, transform: `translateX(${-out * 200}px)`}}>
      <div style={{position: 'absolute', left: 90, top: 480, width: 900, height: 640, borderRadius: 44, background: '#141111', border: `4px solid ${C.line}`, overflow: 'hidden'}}>
        <div style={{height: 120, borderBottom: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 40px'}}>
          <div style={{width: 76, height: 76, borderRadius: '50%', background: 'linear-gradient(135deg,#e5383b,#7a1f21)'}} />
          <div><div style={{fontSize: 40, fontWeight: 900}}>mia.makes</div><div style={{fontSize: 28, fontWeight: 600, color: C.muted}}>UGC creator · 48k</div></div>
        </div>
        <div style={{position: 'absolute', right: 40, top: 170, maxWidth: 680, background: '#3a3433', borderRadius: '40px 40px 10px 40px', padding: '30px 38px',
          fontSize: 54, fontWeight: 800, lineHeight: 1.12}}>
          <span style={{position: 'relative'}}>{CONFIG.badDm}
            <span style={{position: 'absolute', left: 0, top: '50%', height: 8, width: `${100 * strike}%`, background: C.red, borderRadius: 4}} /></span>
        </div>
        <div style={{position: 'absolute', right: 46, top: 400, fontSize: 32, fontWeight: 700, color: t >= 1.2 ? C.red : C.muted}}>
          {t < 1.2 ? 'Delivered' + '.'.repeat(dots) : CONFIG.seen}</div>
      </div>
      {t >= 1.2 && (
        <div style={{position: 'absolute', left: 130, top: 940, fontSize: 84, fontWeight: 900, color: C.red, border: `10px solid ${C.red}`, borderRadius: 24,
          padding: '6px 34px', letterSpacing: 4, background: 'rgba(10,9,9,.85)', transform: `rotate(-8deg) scale(${0.4 + 0.6 * st})`, opacity: clamp(st) * (1 - clamp((t - 2.4) / 0.25))}}>
          {CONFIG.stamp}</div>
      )}
      {CONFIG.callouts.map((c, i) => {
        if (t < c.at) return null; const p = backOut((t - c.at) / 0.3);
        return (<div key={i} style={{position: 'absolute', left: c.x, top: c.y, zIndex: 30, background: C.red, color: C.white, fontSize: 48, fontWeight: 900,
          borderRadius: 999, padding: '14px 30px', whiteSpace: 'nowrap', transform: `scale(${p}) rotate(${i % 2 ? 3 : -3}deg)`, boxShadow: '0 16px 50px rgba(0,0,0,.6)'}}>✕ {c.text}</div>);
      })}
    </div>
  );
};

/** Demo panel: template chip, fields fill one by one, then the 4-line message builds in a preview with a SEND button. */
const Builder: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; if (t < T.builder || t >= T.debate + 0.2) return null;
  const k = backOut((t - T.builder) / 0.4); const msgOn = t >= T.message;
  const shift = msgOn ? easeOut((t - T.message) / 0.4) : 0;
  return (
    <div style={{position: 'absolute', left: 70, top: 440, width: 940, zIndex: 30, transform: `translateY(${(1 - k) * 400}px)`, opacity: clamp((t - T.builder) / 0.15)}}>
      <div style={{borderRadius: 36, background: C.panel, border: `4px solid ${C.line}`, padding: '30px 36px', height: 960, boxSizing: 'border-box', overflow: 'hidden', position: 'relative'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 32, fontWeight: 800, letterSpacing: 4, color: C.muted}}>{CONFIG.builder.title}</div>
          <div style={{fontSize: 28, fontWeight: 800, color: C.green}}>● CRM</div>
        </div>
        <div style={{marginTop: 20, display: 'inline-block', background: C.white, color: C.bg, fontSize: 38, fontWeight: 900, borderRadius: 16, padding: '12px 24px',
          transform: `scale(${backOut((t - T.builder - 0.2) / 0.3)})`, transformOrigin: '0 50%'}}>{CONFIG.builder.template} ▾</div>
        <div style={{transform: `translateY(${-shift * 40}px) scale(${1 - 0.18 * shift})`, transformOrigin: '0 0', marginTop: 26}}>
          {CONFIG.builder.fields.map((f, i) => {
            const at = T.builder + 0.5 + i * T.fieldGap; const typed = clamp((t - at) / 0.3); const n = Math.round(f.v.length * typed);
            return (
              <div key={i} style={{display: 'flex', alignItems: 'center', height: 92, marginTop: 12, borderRadius: 18, background: '#201c1b',
                border: `3px solid ${typed > 0 && typed < 1 ? C.red : C.line}`, padding: '0 26px'}}>
                <div style={{width: 200, fontSize: 32, fontWeight: 700, color: C.muted}}>{f.k}</div>
                <div style={{fontSize: 42, fontWeight: 800, whiteSpace: 'nowrap'}}>{f.v.slice(0, n)}{typed > 0 && typed < 1 ? '|' : ''}</div>
                {typed >= 1 && <div style={{marginLeft: 'auto', fontSize: 38, color: C.green, fontWeight: 900}}>✓</div>}
              </div>
            );
          })}
        </div>
        {msgOn && (
          <div style={{position: 'absolute', left: 36, right: 36, top: 520, borderRadius: 30, background: '#0f1a13', border: `4px solid ${C.green}`, padding: '28px 32px',
            boxShadow: '0 0 60px rgba(94,227,143,.25)', transform: `translateY(${(1 - easeOut((t - T.message) / 0.35)) * 300}px)`}}>
            <div style={{fontSize: 28, fontWeight: 800, letterSpacing: 3, color: C.green, marginBottom: 12}}>PREVIEW · TO @MIA.MAKES</div>
            {CONFIG.message.map((l, i) => {
              const at = T.message + 0.3 + i * T.lineGap; if (t < at) return null; const p = easeOut((t - at) / 0.25);
              return <div key={i} style={{fontSize: 42, fontWeight: 800, lineHeight: 1.3, opacity: p, transform: `translateX(${(1 - p) * 40}px)`, whiteSpace: 'nowrap'}}>{l}</div>;
            })}
            {t >= T.message + 0.3 + 4 * T.lineGap && (
              <div style={{marginTop: 16, display: 'inline-block', background: C.green, color: C.bg, fontSize: 36, fontWeight: 900, borderRadius: 999, padding: '10px 30px',
                transform: `scale(${backOut((t - T.message - 0.3 - 4 * T.lineGap) / 0.3)})`}}>Copy + log ➜</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/** Payoff: follow-up queue (overdue first) with the new creator sliding in, a 3D ring behind the Day 3 badge. */
const Queue: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; if (t < T.payoff || t >= T.end) return null;
  const k = clamp((t - T.payoff) / 0.2);
  return (
    <div style={{position: 'absolute', left: 70, top: 390, width: 940, zIndex: 30, opacity: k}}>
      <div style={{textAlign: 'center', fontSize: 34, fontWeight: 800, letterSpacing: 4, color: C.muted}}>FOLLOW-UP QUEUE · OVERDUE FIRST</div>
      <div style={{position: 'relative', height: 420, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{textAlign: 'center', transform: `scale(${0.8 + 0.2 * backOut((t - T.payoff - 0.3) / 0.35)})`}}>
          <div style={{fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1, color: C.white}}>Day 3</div>
          <div style={{fontSize: 38, fontWeight: 800, color: C.green, marginTop: 10, background: 'rgba(10,9,9,.85)', borderRadius: 999, padding: '6px 22px', display: 'inline-block'}}>follow-up queued for you</div>
        </div>
      </div>
      {CONFIG.queue.map((q, i) => {
        const at = T.payoff + 0.2 + i * 0.3; if (t < at) return null; const p = backOut((t - at) / 0.3);
        const col = q.tone === 'bad' ? C.red : q.tone === 'mid' ? C.white : C.green;
        return (
          <div key={i} style={{marginTop: 18, height: 120, borderRadius: 24, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 24,
            background: q.tone === 'good' ? '#0f1a13' : C.panel, border: `4px solid ${q.tone === 'good' ? C.green : C.line}`,
            transform: `translateX(${(1 - p) * 300}px)`, boxShadow: q.tone === 'good' ? '0 0 50px rgba(94,227,143,.3)' : 'none'}}>
            <div style={{width: 26, height: 26, borderRadius: '50%', background: col, flexShrink: 0}} />
            <div><div style={{fontSize: 42, fontWeight: 900}}>{q.name}</div><div style={{fontSize: 32, fontWeight: 700, color: col}}>{q.note}</div></div>
          </div>
        );
      })}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  // punch-ins: slow push on the hook, pop on the builder, pop on the message
  const zoom = t < 2.4 ? 1 + 0.05 * easeOut(t / 2.3)
    : t >= T.builder && t < T.builder + 0.6 ? 1 + 0.04 * Math.sin(Math.PI * clamp((t - T.builder) / 0.6))
    : t >= T.message && t < T.debate ? 1 + 0.05 * easeOut((t - T.message) / 0.4) : 1;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: '540px 860px'}}>
        <Canvas3D zIndex={5}><Drifters /></Canvas3D>
        {t >= T.builder && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={108} />
        <SeenThread t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <Builder t={t} />
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        <Canvas3D zIndex={25}>
          <PayoffRing cx={540} cy={645} fromS={T.payoff + 0.3} toS={T.end} r={185} />
        </Canvas3D>
        <Queue t={t} />
        <Canvas3D zIndex={45}><Envelope3D fromS={T.payoff} /></Canvas3D>
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
