/**
 * DAILY VIDEO — 2026-12-19 · format C (product demo) · Store Profit OS — cash runway.
 * Idea (example figures): $9,000 cash. December week: gross profit +$2,400, ads −$1,200, fixed −$2,200 = −$1,000/wk → 9 weeks.
 *   January mode: sales −25% → gross profit +$1,800, holiday returns −$200 → −$1,800/wk → 5 weeks.
 *   What-if: ads $1,200 → $900/wk → −$1,500/wk → 6 weeks.
 * Timeline (s): 0 hook + cash card + 9 3D week blocks · 1.0 "?" badge on the strip · 2.4 runway panel, rows slide in · 4.4 net + 9 weeks
 *               · 5.2 January toggle flips (colour flip) · 5.6 GP drops · 6.0 returns row · 6.5 net −$1,800 · 7.4 punch-in, 4 blocks fall
 *               · 9.0 debate bubble · 10.8 payoff (3D ring) · 11.8 what-if chip · 12.6 end card · 15.0 end.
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
  hook: ['Watch 9 weeks', 'of cash', 'become [5].'],
  card: {title: 'Cash in bank', sub: 'after December · example', value: '$9,000', foot: 'feels like plenty'},
  hookTag: {at: 1.0, text: 'how long will it last?'},
  panelTitle: 'Cash runway',
  rows: [
    {l: 'Cash in bank', d: '$9,000', j: '$9,000', c: 'w'},
    {l: 'Gross profit / wk', d: '+$2,400', j: '+$1,800', c: 'g', jNote: 'sales −25%'},
    {l: 'Ads / wk', d: '−$1,200', j: '−$1,200', c: 'r'},
    {l: 'Fixed costs / wk', d: '−$2,200', j: '−$2,200', c: 'r'},
    {l: 'Holiday returns / wk', d: '', j: '−$200', c: 'r', jOnly: true},
  ],
  net: {l: '= cash burn / wk', d: '−$1,000', j: '−$1,800'},
  weeks: {d: 9, j: 5},
  captions: [
    {at: 2.4, text: '[December] week'}, {at: 5.2, text: 'Now: [January]'}, {at: 7.4, text: '[5] weeks left'},
    {at: 9.0, text: '[Hot] take:'}, {at: 10.8, text: 'Plan it [now]'},
  ],
  debate: 'Your best month is the\n[most dangerous one\nto spend.]',
  payoff: {kicker: 'JANUARY RUNWAY', value: '5 wks', formula: '$9,000 ÷ $1,800 burn a week', note: 'example figures · not a forecast'},
  compare: 'what-if: ads $1,200 → $900/wk = 6 weeks',
  end: {line1: 'Know your runway', line2: 'before January.', product: 'Store Profit OS', pillSize: 46},
  t: {panel: 2.4, rows: 2.8, rowGap: 0.28, net: 4.4, jan: 5.2, gp: 5.6, ret: 6.0, jnet: 6.5, drop: 7.4, debate: 9.0, payoff: 10.8, compare: 11.8, end: 12.6},
};
// --------------------------------------------------------

const STRIP_Y = 1228; const BLOCK = 86; const GAP = 13; const STRIP_X = 96;
const px = (x: number, y: number): [number, number, number] => [x - 540, 960 - y, 0];

/** 9 real 3D week blocks; after T.drop the last 4 turn red and fall away, one by one. */
const WeekBlocks: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; const n = CONFIG.weeks.d; const keep = CONFIG.weeks.j;
  return (<>{Array.from({length: n}).map((_, i) => {
    const cx = STRIP_X + i * (BLOCK + GAP) + BLOCK / 2;
    const appear = backOut((t - i * 0.05) / 0.3);
    const lost = i >= keep; const dropAt = T.drop + 0.25 + (n - 1 - i) * 0.12;
    const f = lost ? clamp((t - dropAt) / 0.9) : 0;
    const warn = lost && t >= T.jnet;
    const wob = t >= 1.0 && t < 2.4 && i === n - 1 ? Math.sin(t * 18) * 0.25 : 0;
    const [x, y] = px(cx, STRIP_Y + f * f * 900);
    const color = warn ? C.red : (t >= T.net && t < T.jan ? C.green : C.white);
    return (<mesh key={i} position={[x, y, 40]} rotation={[-0.45 + f * 3, 0.35 * Math.sin(t * 1.1 + i) + f * 2, wob + f * 1.5]} scale={Math.max(0.01, appear * (1 - 0.4 * f))}>
      <boxGeometry args={[BLOCK, 74, 60]} />
      <meshStandardMaterial color={color} emissive={warn ? C.red : '#000000'} emissiveIntensity={warn ? 0.3 : 0} metalness={0.25} roughness={0.35} />
    </mesh>);
  })}</>);
};

const StripLabels: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; const jan = t >= T.jnet;
  const dropP = clamp((t - T.drop - 0.25) / 0.9);
  const weeks = t < T.drop ? CONFIG.weeks.d : Math.round(CONFIG.weeks.d - (CONFIG.weeks.d - CONFIG.weeks.j) * dropP);
  const q = t >= 1.0 && t < 2.4;
  const pop = t >= T.drop + 1.1 ? backOut((t - T.drop - 1.1) / 0.3) : 1;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 12}}>
      <div style={{position: 'absolute', left: 70, top: 1090, width: 900, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
        <span style={{fontSize: 38, fontWeight: 800, letterSpacing: 4, color: C.muted}}>RUNWAY</span>
        <span style={{fontSize: 64, fontWeight: 900, letterSpacing: -2, color: weeks <= CONFIG.weeks.j ? C.red : C.white, display: 'inline-block',
          transform: `scale(${weeks <= CONFIG.weeks.j ? 0.8 + 0.2 * pop : (q ? 0.8 + 0.2 * backOut((t - 1.0) / 0.3) : 1)})`, transformOrigin: '100% 60%'}}>
          {q ? <span style={{color: C.red}}>? weeks</span> : `${weeks} weeks`}</span>
      </div>
      {Array.from({length: CONFIG.weeks.d}).map((_, i) => (
        <div key={i} style={{position: 'absolute', top: 1284, left: STRIP_X + i * (BLOCK + GAP), width: BLOCK, textAlign: 'center', fontSize: 26, fontWeight: 800,
          color: jan && i >= CONFIG.weeks.j ? C.red : C.muted, opacity: i >= CONFIG.weeks.j ? 1 - dropP : 1}}>W{i + 1}</div>
      ))}
    </div>
  );
};

/** Hook visual: a bank-balance card readable on frame 1, then a tag pops. */
const CashCard: React.FC<{t: number}> = ({t}) => {
  const out = clamp((t - 2.2) / 0.3); if (out >= 1) return null;
  const q = CONFIG.card; const tg = t >= CONFIG.hookTag.at ? backOut((t - CONFIG.hookTag.at) / 0.3) : 0;
  return (
    <div style={{position: 'absolute', inset: 0, zIndex: 20, opacity: 1 - out}}>
      <div style={{position: 'absolute', left: 70, top: 590, width: 900, height: 400, borderRadius: 40, background: '#1c1918', border: `4px solid ${C.green}`,
        boxShadow: '0 0 70px rgba(94,227,143,.25)'}}>
        <div style={{position: 'absolute', left: 44, top: 38}}><div style={{fontSize: 40, fontWeight: 800}}>{q.title}</div>
          <div style={{fontSize: 30, fontWeight: 600, color: C.muted}}>{q.sub}</div></div>
        <div style={{position: 'absolute', left: 40, top: 150, fontSize: 170, fontWeight: 900, letterSpacing: -6, lineHeight: 1, color: C.green}}>{q.value}</div>
        <div style={{position: 'absolute', left: 48, top: 325, fontSize: 38, fontWeight: 700, color: C.muted}}>{q.foot}</div>
      </div>
      {t >= CONFIG.hookTag.at && (
        <div style={{position: 'absolute', left: 300, top: 960, zIndex: 25, fontSize: 52, fontWeight: 900, color: C.bg, background: C.white, whiteSpace: 'nowrap',
          borderRadius: 20, padding: '12px 30px', transform: `rotate(-4deg) scale(${tg})`, boxShadow: '0 20px 60px rgba(0,0,0,.6)'}}>{CONFIG.hookTag.text}</div>
      )}
    </div>
  );
};

/** The Store Profit OS cash-runway panel: rows slide in, then the January toggle flips and values update. */
const RunwayPanel: React.FC<{t: number}> = ({t}) => {
  const T = CONFIG.t; if (t < T.panel || t >= T.debate + 0.2) return null;
  const k = backOut((t - T.panel) / 0.35); const jan = t >= T.jan; const jk = jan ? backOut((t - T.jan) / 0.25) : 0;
  const netJ = t >= T.jnet; const netOn = t >= T.net;
  const val = (r: typeof CONFIG.rows[number], i: number) => (i === 1 ? t >= T.gp : t >= T.jan) ? r.j : r.d;
  return (
    <div style={{position: 'absolute', left: 70, top: 330, width: 900, height: 735, zIndex: 30, borderRadius: 36, background: C.panel,
      border: `4px solid ${netJ ? C.red : C.line}`, boxShadow: netJ ? '0 0 60px rgba(229,56,59,.25)' : 'none',
      transform: `translateY(${(1 - k) * 300}px)`, opacity: clamp((t - T.panel) / 0.15), boxSizing: 'border-box', padding: '30px 40px'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div><div style={{fontSize: 26, fontWeight: 800, letterSpacing: 3, color: C.muted}}>STORE PROFIT OS</div>
          <div style={{fontSize: 48, fontWeight: 900, letterSpacing: -1}}>{CONFIG.panelTitle}</div></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 800, color: jan ? C.red : C.muted,
          transform: `scale(${jan ? 1 + 0.12 * (1 - clamp((t - T.jan) / 0.4)) : 1})`}}>
          January
          <div style={{width: 96, height: 52, borderRadius: 26, background: jan ? C.red : '#2e2827', position: 'relative'}}>
            <div style={{position: 'absolute', top: 6, left: 6 + 44 * jk, width: 40, height: 40, borderRadius: 20, background: C.white}} /></div>
        </div>
      </div>
      {CONFIG.rows.map((r, i) => {
        const st = r.jOnly ? T.ret : T.rows + i * T.rowGap; if (t < st) return null;
        const changedAt = i === 1 ? T.gp : -1; const flash = changedAt > 0 && t >= changedAt ? 1 - clamp((t - changedAt) / 0.5) : 0;
        return (<div key={i} style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginTop: 20, fontSize: 44, fontWeight: 800,
          transform: `translateX(${(1 - backOut((t - st) / 0.25)) * 140}px)`, opacity: clamp((t - st) / 0.12),
          background: flash > 0 ? `rgba(229,56,59,${0.25 * flash})` : 'transparent', borderRadius: 12}}>
          <span style={{color: '#cfc7c1'}}>{r.l}{i === 1 && t >= T.gp && <span style={{fontSize: 28, color: C.red, marginLeft: 14}}>{r.jNote}</span>}</span>
          <span style={{color: r.c === 'r' ? C.red : r.c === 'g' ? C.green : C.white, fontVariantNumeric: 'tabular-nums'}}>{val(r, i)}</span></div>);
      })}
      {netOn && (
        <div style={{position: 'absolute', left: 40, right: 40, bottom: 30, borderTop: `3px solid ${C.line}`, paddingTop: 18, display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', transform: `scale(${backOut((t - (netJ ? T.jnet : T.net)) / 0.3)})`}}>
          <span style={{fontSize: 40, fontWeight: 800, color: netJ ? C.red : C.white}}>{CONFIG.net.l}</span>
          <span style={{fontSize: 84, fontWeight: 900, letterSpacing: -3, color: C.red}}>{netJ ? CONFIG.net.j : CONFIG.net.d}</span>
        </div>
      )}
    </div>
  );
};

export const Daily: React.FC = () => {
  const frame = useCurrentFrame(); const {fps} = useVideoConfig(); const t = frame / fps; const T = CONFIG.t;
  const punch = t >= T.drop && t < T.debate ? 1 + 0.07 * easeOut((t - T.drop) / 0.35) : (t < 2.4 ? 1 + 0.04 * easeOut(t / 2.2) : 1);
  const origin = t >= T.drop ? '540px 300px' : '540px 800px';
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: FONT, color: C.white}}>
      {CONFIG.showExampleLabel && <ExampleLabel dim={t >= T.debate && t < T.payoff} />}
      <AbsoluteFill style={{transform: `scale(${punch})`, transformOrigin: origin}}>
        <Hook lines={CONFIG.hook} size={120} top={150} />
        <CashCard t={t} />
        <BeatCaption beats={CONFIG.captions} until={T.end} top={175} />
        <RunwayPanel t={t} />
        <StripLabels t={t} />
        <Canvas3D zIndex={14}>
          <Drifters />
          <WeekBlocks t={t} />
        </Canvas3D>
        <CommentBubble text={CONFIG.debate} fromS={T.debate} toS={T.payoff} />
        {t >= T.payoff + 0.1 && t < T.end && (<>
          <Canvas3D zIndex={29}><PayoffRing cx={540} cy={700} fromS={T.payoff + 0.1} toS={T.end} r={400} /></Canvas3D>
          <div style={{position: 'absolute', left: 70, top: 380, width: 900, height: 660, borderRadius: 36, background: 'rgba(16,26,19,.94)', border: `4px solid ${C.green}`,
            boxShadow: '0 0 80px rgba(94,227,143,.35)', textAlign: 'center', paddingTop: 56, zIndex: 30, opacity: clamp((t - T.payoff - 0.1) / 0.2),
            transform: `scale(${0.9 + 0.1 * backOut((t - T.payoff - 0.1) / 0.3)})`, boxSizing: 'border-box'}}>
            <div style={{fontSize: 40, fontWeight: 800, letterSpacing: 3, color: C.green}}>{CONFIG.payoff.kicker}</div>
            <div style={{fontSize: 210, fontWeight: 900, letterSpacing: -6, color: C.green, lineHeight: 1, marginTop: 14}}>{CONFIG.payoff.value}</div>
            <div style={{fontSize: 42, fontWeight: 700, color: '#cfc7c1', marginTop: 20}}>{CONFIG.payoff.formula}</div>
            <div style={{fontSize: 30, fontWeight: 700, color: C.muted, marginTop: 8, letterSpacing: 2}}>{CONFIG.payoff.note.toUpperCase()}</div>
            {t >= T.compare && (
              <div style={{display: 'inline-block', marginTop: 40, background: '#1f1112', border: `3px solid ${C.red}`, borderRadius: 999, padding: '16px 30px',
                fontSize: 34, fontWeight: 800, color: C.white, whiteSpace: 'nowrap', transform: `scale(${backOut((t - T.compare) / 0.3)})`}}>{CONFIG.compare}</div>
            )}
          </div>
        </>)}
      </AbsoluteFill>
      <EndCard fromS={T.end} {...CONFIG.end} />
    </AbsoluteFill>
  );
};
