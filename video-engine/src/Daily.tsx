/**
 * DAILY VIDEO — 2026-12-24 · format B (maths breakdown) · Store Profit OS (what-if: price vs CPA).
 * Idea (example figures): $39.99 sale − $12.70 product+shipping − $2.66 fees/refunds − $0.50 other − $14.00 ads = $10.13 kept.
 *   What-if +$5 price → $44.99: fees scale to $2.99 → $14.80 kept (+$4.67, +46%). Matching that by cutting ads means CPA $14.00 → $9.33 (−33%).
 *   Caveat on screen: only if conversion holds — test it.
 * Trend borrowed: "SAME T-SHIRT. WHO EARNS MORE?" same-product comparison (@valorgi) + step-by-step margin breakdown bars
 *   (@bryanwbowman, 59x) — vidIQ IG/TikTok outliers, last 30 days.
 * Timeline (s): 0 hook + price tag + 3D coin stack · 0.3 "+$5?" sticker · 1.2 note · 2.4 rows · 2.7.. values + 3D bars · 4.8 total
 *               · 5.6 flip to $44.99 · 7.2 punch-in on total + badge · 8.6 debate bubble · 10.6 payoff (3D ring) · 12.5 end card · 15.0 end.
 */
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FONT} from './brand';
import {Hook} from './components/Hook';
import {BeatCaption} from './components/BeatCaption';
import {CommentBubble} from './components/CommentBubble';
import {EndCard} from './components/EndCard';
import {ExampleLabel} from './components/ExampleLabel';
import {Canvas3D, Bars3D, Drifters, PayoffRing, type Lane3D} from './components/Lanes3D';
import {Coins3D} from './components/Coins3D';
import {backOut, clamp, easeOut} from './components/anim';

export const DAILY_SECONDS = 15;

// ---------------- CONFIG (edit per day) ----------------
const CONFIG = {
  showExampleLabel: true,
  hook: ['Stop cutting', '[ad spend.]', 'Test your price.'],
  tag: {price: '$39.99', sticker: '+$5?', stickerAt: 0.3, noteAt: 1.2, note: 'same product · same ads'},
  sub: ['one order · where the money goes', 'same order at $44.99 · fees scale with price'],
  rows: [
    {label: 'Sale price', a: 39.99, b: 44.99, sign: '', good: true},
    {label: 'Product + shipping', a: 12.70, b: 12.70, sign: '−', good: false},
    {label: 'Fees + refunds', a: 2.66, b: 2.99, sign: '−', good: false},
    {label: 'Other costs', a: 0.50, b: 0.50, sign: '−', good: false},
    {label: 'Ads per order', a: 14.00, b: 14.00, sign: '−', good: false},
  ],
  kept: {a: 10.13, b: 14.80},
  badge: '+$4.67 PER ORDER · +46%',
  captions: [
    {at: 2.4, text: 'One [$39.99] order'}, {at: 4.8, text: '[$10.13] left'}, {at: 5.6, text: 'Now add [$5]'},
    {at: 7.2, text: '[+46%] per order'}, {at: 8.6, text: '[Hot] take:'}, {at: 10.6, text: 'Test the [price]'},
  ],
  debate: 'Your price is easier\nto fix [than your CPA.]',
  payoff: {kicker: '+$5 ON PRICE · EXAMPLE', value: '+46%', formula: 'profit per order $10.13 → $14.80\nsame as ads 33% cheaper ($14 → $9.33)', note: 'only if conversion holds · test it'},
  end: {line1: 'Test the price', line2: 'before the ads.', product: 'Store Profit OS', pillSize: 46},
  t: {rows: 2.4, vals: 2.7, valGap: 0.4, total: 4.8, flip: 5.6, focus: 7.2, debate: 8.6, payoff: 10.6, end: 12.5},
};
// --------------------------------------------------------

const TOP = [540, 684, 828, 972, 1116]; const ROW_H = 130; const TRACK_X = 106; const TRACK_W = 828; const SCALE = 46;
const money = (n: number) => '$' + n.toFixed(2);

/** Hook visual: a price tag on screen from frame 1, "+$5?" sticker pops at 0.3 s, note at 1.2 s. 3D coin stack beside it. */
const PriceTag: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.1) / 0.3); if (out >= 1) return null;
  const s = CONFIG.tag; const st = backOut((t - s.stickerAt) / 0.25); const nt = t >= s.noteAt ? backOut((t - s.noteAt) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 90, top: 640, width: 520, height: 300, borderRadius: 30, background: C.white, color: C.bg,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 150, fontWeight: 900, letterSpacing: -6,
        transform: `rotate(-4deg) scale(${1 + 0.03 * Math.sin(t * 4)})`, boxShadow: '0 30px 80px rgba(0,0,0,.6)'}}>
        <div style={{position: 'absolute', left: 34, top: 34, width: 34, height: 34, borderRadius: '50%', background: C.bg}} />{s.price}</div>
      {t >= s.stickerAt && <div style={{position: 'absolute', left: 430, top: 590, fontSize: 84, fontWeight: 900, color: C.white, background: C.red, borderRadius: 22,
        padding: '8px 28px', transform: `rotate(8deg) scale(${0.4 + 0.6 * st})`, boxShadow: '0 0 70px rgba(229,56,59,.6)', whiteSpace: 'nowrap', zIndex: 30}}>{s.sticker}</div>}
      {t >= s.noteAt && <div style={{position: 'absolute', left: 110, top: 1030, fontSize: 52, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
        borderRadius: 20, padding: '12px 30px', transform: `rotate(-3deg) scale(${nt})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)', zIndex: 30}}>{s.note}</div>}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const focus = t >= T.focus && t < T.debate; const flipped = t >= T.flip;
  const zoom = focus ? 1 + 0.07 * easeOut((t - T.focus) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const out = t >= T.payoff ? easeOut((t - T.payoff) / 0.4) : 0;
  const lanes: Lane3D[] = CONFIG.rows.map((r, i) => {
    const y = TOP[i] + ROW_H - 32;
    return flipped
      ? {y, fromX: TRACK_X, maxW: TRACK_W, value: r.b, scaleMax: SCALE, startS: T.flip + 0.05 + i * 0.08, resultS: T.flip + 0.6, good: r.good}
      : {y, fromX: TRACK_X, maxW: TRACK_W, value: r.a, scaleMax: SCALE, startS: T.vals + i * T.valGap, resultS: T.total, good: r.good};
  }).filter((l) => t >= l.startS);
  const totalK = t >= T.total ? backOut((t - T.total) / 0.3) : 0;
  const flipK = flipped ? clamp((t - T.flip) / 0.5) : 0;
  const kept = flipped ? CONFIG.kept.a + (CONFIG.kept.b - CONFIG.kept.a) * easeOut((t - T.flip - 0.3) / 0.6) : CONFIG.kept.a;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      <AbsoluteFill style={{transform: `scale(${zoom})`, transformOrigin: focus ? '540px 1000px' : '540px 800px'}}>
        {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
        <Hook lines={CONFIG.hook} size={112} top={130} />
        <PriceTag t={t} />
        {t < 2.5 && <Canvas3D zIndex={15}><Coins3D cx={830} baseY={1000} start={5} max={12} everyS={0.2} r={80} h={26} outS={2.1} /></Canvas3D>}
        <BeatCaption beats={CONFIG.captions} until={T.end} />
        <div style={{position: 'absolute', left: 70, top: 465, width: 940, fontSize: 38, fontWeight: 600, color: flipped ? C.green : '#b9b0aa', zIndex: 20,
          opacity: t >= T.rows && t < T.focus ? clamp((t - T.rows) / 0.2) : 0}}>{flipped ? CONFIG.sub[1] : CONFIG.sub[0]}</div>
        {t >= T.rows && CONFIG.rows.map((r, i) => {
          const inK = backOut((t - T.rows - i * 0.08) / 0.35); const vt = T.vals + i * T.valGap; const vp = easeOut((t - vt) / 0.45);
          const changed = flipped && r.a !== r.b; const ck = changed ? backOut((t - T.flip - 0.05 - i * 0.08) / 0.3) : 1;
          const v = flipped ? r.b : r.a; const shown = flipped ? v : v * clamp(vp);
          const lit = t >= T.total; const col = !lit ? C.white : r.good ? C.green : C.red;
          const dim = focus ? 0.35 : (t >= T.debate ? 0.25 : 1);
          return (
            <div key={i} style={{position: 'absolute', left: 70, top: TOP[i], width: 900, height: ROW_H, borderRadius: 24, zIndex: 5,
              background: changed ? '#1d1a12' : C.panel, border: `3px solid ${changed ? '#f2c14e' : C.line}`,
              opacity: (1 - out) * dim * clamp((t - T.rows - i * 0.08) / 0.15), transform: `translateX(${(1 - inK) * 160}px) translateY(${out * 120}px) rotateX(${flipK > 0 && flipK < 1 ? Math.sin(flipK * Math.PI) * 30 : 0}deg)`}}>
              <div style={{position: 'absolute', left: 32, top: 14, fontSize: 44, fontWeight: 900, letterSpacing: -1}}>{r.label}</div>
              <div style={{position: 'absolute', right: 32, top: 12, fontSize: 50, fontWeight: 900, fontVariantNumeric: 'tabular-nums', color: col,
                transform: `scale(${ck})`, transformOrigin: 'right center'}}>{t >= vt ? `${r.sign}${money(shown)}` : '—'}</div>
              <div style={{position: 'absolute', left: 36, right: 36, bottom: 16, height: 30, borderRadius: 15, background: '#262120'}} />
            </div>
          );
        })}
        <Canvas3D zIndex={10} opacity={(1 - out) * (focus ? 0.35 : 1)}>
          <Drifters />
          <Bars3D lanes={lanes} />
        </Canvas3D>
        {t >= T.total && t < T.payoff && (
          <div style={{position: 'absolute', left: 70, top: 1268, width: 900, height: 124, borderRadius: 28, zIndex: 25,
            background: flipped ? C.green : C.white, color: C.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 66, fontWeight: 900, letterSpacing: -1.5,
            transform: `scale(${0.7 + 0.3 * totalK})`, opacity: 1 - out, boxShadow: flipped ? `0 0 ${50 + 20 * Math.sin(t * 6)}px rgba(94,227,143,.5)` : 'none'}}>
            <span>= <span style={{fontVariantNumeric: 'tabular-nums'}}>{money(kept)}</span> kept</span>
          </div>
        )}
        {focus && t >= T.focus + 0.15 && (
          <div style={{position: 'absolute', left: 120, top: 1150, zIndex: 30, fontSize: 54, fontWeight: 900, background: C.red, padding: '14px 28px', borderRadius: 16, whiteSpace: 'nowrap',
            transform: `rotate(-4deg) scale(${backOut((t - T.focus - 0.15) / 0.25)})`, boxShadow: '0 0 50px rgba(229,56,59,.5)', border: `5px solid ${C.white}`}}>{CONFIG.badge}</div>
        )}
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={25}><PayoffRing cx={540} cy={880} fromS={T.payoff + 0.1} toS={T.end} r={380} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 560, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.88)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2), boxSizing: 'border-box',
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`}}>
            <div style={{fontSize: 42, fontWeight: 800, letterSpacing: 4, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 200, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 38, fontWeight: 700, color: '#cfc7c1', marginTop: 26, whiteSpace: 'pre-line', lineHeight: 1.35}}>{CONFIG.payoff.formula}</div>
            {t >= T.payoff + 1.0 && (
              <div style={{display: 'inline-block', marginTop: 30, background: '#0a0909', border: `3px solid ${C.white}`, borderRadius: 999, padding: '14px 34px',
                fontSize: 36, fontWeight: 800, color: C.white, transform: `scale(${backOut((t - T.payoff - 1.0) / 0.3)})`}}>{CONFIG.payoff.note}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
