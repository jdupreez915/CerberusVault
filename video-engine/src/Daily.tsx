/**
 * DAILY VIDEO — 2026-12-25 · format C (product demo) · Influencer & UGC Outreach CRM.
 * Idea (example figures): three creator deals tracked by discount code get a verdict each —
 *   Maya ($350, 2 posts) 26 orders · 3.07x → REBOOK; Jonny ($500, 1 post) 9 orders · 0.74x → TEST AGAIN; Lena ($200, 3 posts) 2 orders · 0.41x → DROP.
 *   Then the follow-up queue sorts overdue first. Debate: one flop post isn't a bad creator.
 * Trend borrowed: rapid-fire order-notification pop-ups as the hook visual (@courle5, 45x) + "do this / not this" check-vs-X verdicts
 *   (@bryanwbowman, 105x) — vidIQ IG/TikTok outliers, last 30 days.
 * Timeline (s): 0 hook + code-used toasts (0.3..) · 2.4 deal rows · 2.8.. orders + 3D bars · 5.2.. verdict stamps · 6.8 punch-in on TEST AGAIN + badge
 *               · 7.8 follow-up queue slides in · 9.6 debate bubble · 10.9 payoff (3D ring) · 12.5 end card · 15.0 end.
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
const AMBER = '#f2c14e';

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['Store owners', 'paying [creators:]', 'who gets rebooked?'],
  toasts: ['Code MAYA15 used · order #1041', 'Code MAYA15 used · order #1042', 'Code JONNY10 used · order #1043', 'Code MAYA15 used · order #1044'],
  sub: '3 creator deals · tracked by discount code',
  rows: [
    {name: 'Maya · UGC', meta: '$350 · 2 posts · MAYA15', orders: 26, roas: '3.07x', verdict: 'REBOOK', col: C.green},
    {name: 'Jonny · TikTok', meta: '$500 · 1 post · JONNY10', orders: 9, roas: '0.74x', verdict: 'TEST AGAIN', col: AMBER},
    {name: 'Lena · Reels', meta: '$200 · 3 posts · LENA20', orders: 2, roas: '0.41x', verdict: 'DROP', col: C.red},
  ],
  badge: '1 POST ≠ A VERDICT',
  queue: [
    {who: 'Jonny', what: 'send new hook brief', when: '3 DAYS OVERDUE', col: C.red},
    {who: 'Maya', what: 'rebook offer', when: 'DUE TODAY', col: AMBER},
    {who: 'Lena', what: 'thank-you + close out', when: 'NEXT WEEK', col: C.muted},
  ],
  captions: [
    {at: 2.4, text: '3 creators. [3 codes.]'}, {at: 5.2, text: 'The codes [decide]'}, {at: 6.8, text: 'Not [one] post'},
    {at: 7.8, text: 'Who to [chase] first'}, {at: 9.6, text: '[Hot] take:'}, {at: 10.9, text: 'Rebook the [proof]'},
  ],
  debate: 'One flop post isn’t\n[a bad creator.]',
  payoff: {kicker: '3 DEALS · 3 VERDICTS · EXAMPLE', value: 'REBOOK', formula: 'Maya · 26 orders · 3.07x ROAS\nJonny: test again · Lena: drop', note: 'decided by code orders, not views'},
  end: {line1: 'Judge creators', line2: 'by their codes.', product: 'Influencer & UGC CRM', pillSize: 44},
  t: {rows: 2.4, vals: 2.8, valGap: 0.45, verdict: 5.2, vGap: 0.5, focus: 6.8, queue: 7.8, debate: 9.6, payoff: 10.9, end: 12.5},
};
// --------------------------------------------------------

const TOP = [560, 775, 990]; const ROW_H = 190; const TRACK_X = 106; const TRACK_W = 560; const SCALE = 28;

/** Hook visual: "code used" order toasts pop in fast from 0.3 s (rapid-notification pattern). */
const Toasts: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.1) / 0.3); if (out >= 1) return null;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      {CONFIG.toasts.map((s, i) => {
        const at = 0.3 + i * 0.35; if (t < at) return null; const k = backOut((t - at) / 0.25);
        return (
          <div key={i} style={{position: 'absolute', left: 80, top: 620 + i * 132, width: 860, height: 108, borderRadius: 26, background: i % 2 ? '#1d1a19' : C.white,
            color: i % 2 ? C.white : C.bg, border: `3px solid ${i % 2 ? C.line : C.white}`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', boxSizing: 'border-box',
            fontSize: 42, fontWeight: 800, transform: `translateY(${(1 - k) * -40}px) scale(${0.85 + 0.15 * k})`, opacity: clamp((t - at) / 0.1), boxShadow: '0 20px 50px rgba(0,0,0,.5)'}}>
            <div style={{width: 58, height: 58, borderRadius: 16, background: C.green, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38, fontWeight: 900}}>$</div>
            {s}
          </div>
        );
      })}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.queue; const queueOn = t >= T.queue && t < T.payoff;
  const zoom = focus ? 1 + 0.08 * easeOut((t - T.focus) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const lanes: Lane3D[] = CONFIG.rows.map((r, i) => ({
    y: TOP[i] + ROW_H - 32, fromX: TRACK_X, maxW: TRACK_W, value: r.orders, scaleMax: SCALE,
    startS: T.vals + i * T.valGap, resultS: T.verdict + i * T.vGap, good: i === 0,
  })).filter((l) => t >= l.startS);
  const qIn = queueOn ? easeOut((t - T.queue) / 0.4) : 0;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 870px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Canvas3D zIndex={1} opacity={1 - out}><Drifters /></Canvas3D>
        <Hook lines={CONFIG.hook} size={112} top={130} />
        <Toasts t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 465, width: 940, fontSize: 38, fontWeight: 600, color: '#b9b0aa', zIndex: 20,
          opacity: t >= T.rows && t < T.queue ? clamp((t - T.rows) / 0.2) : 0}}>{CONFIG.sub}</div>
        {t >= T.rows && CONFIG.rows.map((r, i) => {
          const inK = backOut((t - T.rows - i * 0.08) / 0.35); const vt = T.vals + i * T.valGap; const vp = easeOut((t - vt) / 0.45);
          const st = T.verdict + i * T.vGap; const sk = backOut((t - st) / 0.25);
          const isFocus = focus && i === 1; const dim = focus && !isFocus ? 0.35 : (queueOn ? 1 - qIn : 1);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: ROW_H, borderRadius: 26, zIndex: 5,
              background: t >= st ? `${r.col}14` : C.panel, border: `3px solid ${t >= st ? r.col : C.line}`,
              opacity: (1 - out) * dim * clamp((t - T.rows - i * 0.08) / 0.15), transform: `translateX(${(1 - inK) * 160 - qIn * 120}px)`}}>
              <div style={{position: 'absolute', left: 32, top: 16, fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{r.name}</div>
              <div style={{position: 'absolute', left: 34, top: 74, fontSize: 30, fontWeight: 700, color: C.muted}}>{r.meta}</div>
              <div style={{position: 'absolute', right: 30, top: 14, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>
                <div style={{fontSize: 52, fontWeight: 900, lineHeight: 1.1}}>{t >= vt ? `${Math.round(r.orders * clamp(vp))} orders` : '—'}</div>
                <div style={{fontSize: 34, fontWeight: 800, lineHeight: 1.1, color: t >= st ? r.col : '#b9b0aa', opacity: clamp((t - vt - 0.3) / 0.2)}}>{r.roas} ROAS</div>
              </div>
              <div style={{position: 'absolute', left: 36, width: TRACK_W, bottom: 18, height: 28, borderRadius: 14, background: '#262120'}} />
              {t >= st && (
                <div style={{position: 'absolute', right: 26, bottom: 10, fontSize: 34, fontWeight: 900, letterSpacing: 1, color: r.col === AMBER ? C.bg : r.col === C.green ? C.bg : C.white,
                  background: r.col, borderRadius: 12, padding: '4px 18px', transform: `rotate(-5deg) scale(${0.3 + 0.7 * sk})`, boxShadow: `0 0 40px ${r.col}88`, whiteSpace: 'nowrap'}}>{r.verdict}</div>
              )}
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={(1 - out) * (focus ? 0.5 : queueOn ? 0.15 : 1)}>
          <Bars3D lanes={lanes} />
        </Canvas3D>
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 120, top: 1215, zIndex: 30, fontSize: 58, fontWeight: 900, background: AMBER, color: C.bg, padding: '14px 30px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(242,193,78,.5)', border: `5px solid ${C.white}`}}>{CONFIG.badge}</div>
        )}
        {queueOn && (
          <div style={{position: 'absolute', left: 70, top: 470, width: 900, borderRadius: 32, background: '#121010', border: `3px solid ${C.white}`, padding: '34px 36px', boxSizing: 'border-box',
            zIndex: 35, transform: `translateX(${(1 - qIn) * 1000}px)`, boxShadow: '0 30px 90px rgba(0,0,0,.7)'}}>
            <div style={{fontSize: 36, fontWeight: 800, letterSpacing: 3, color: C.red}}>FOLLOW-UPS · OVERDUE FIRST</div>
            {CONFIG.queue.map((q, i) => {
              const at = T.queue + 0.35 + i * 0.3; const k = backOut((t - at) / 0.3);
              return (
                <div key={i} style={{marginTop: 26, height: 140, borderRadius: 22, background: C.panel, border: `3px solid ${i === 0 ? C.red : C.line}`, position: 'relative',
                  opacity: clamp((t - at) / 0.12), transform: `translateX(${(1 - k) * 120}px)`}}>
                  <div style={{position: 'absolute', left: 28, top: 18, fontSize: 48, fontWeight: 900}}>{q.who}</div>
                  <div style={{position: 'absolute', left: 30, top: 80, fontSize: 32, fontWeight: 700, color: '#b9b0aa'}}>{q.what}</div>
                  <div style={{position: 'absolute', right: 24, top: 22, fontSize: 30, fontWeight: 900, color: q.col === C.muted ? C.white : C.bg, background: q.col, borderRadius: 10, padding: '6px 14px'}}>{q.when}</div>
                </div>
              );
            })}
            {t >= T.queue + 1.4 && (
              <div style={{marginTop: 26, fontSize: 32, fontWeight: 800, color: C.green, opacity: clamp((t - T.queue - 1.4) / 0.2)}}>✓ message builder: brief ready to send</div>
            )}
          </div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={380} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.88)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2), boxSizing: 'border-box',
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 40, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 190, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 40, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 0.8 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.white}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 36, fontWeight: 800, color: C.white, transform: `scale(${backOut((t - T.payoff - 0.8) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
