/** Pinterest pin 1000x1500 — rendered as a still. The scheduled task edits PIN per day. */
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './brand';
import {Logo} from './components/Logo';

const PIN = {
  example: true,
  title: ['Cheapest quote.', 'Most [expensive] unit.'],
  sub: 'Same product · 3 suppliers · landed cost per unit',
  rows: [
    {label: '1 · Shenzhen Brightway', value: '$7.31', note: 'quote $4.40 + 0.95 sea ship + 1.32 duty + 0.64 fees', tone: 'good'},
    {label: '2 · Dallas Prime', value: '$7.89', note: 'quote $6.95 + 0.40 ship + no duty + 0.54 fees', tone: 'mid'},
    {label: '3 · Yiwu Homeline', value: '$7.93', note: 'cheapest quote $3.95 + 2.15 air ship + 1.19 duty + 0.64 fees', tone: 'bad'},
    {label: 'Sorted by quote, it was #1', value: '✗', note: 'the quote leaves out shipping, duty and fees', tone: 'bad'},
  ],
  box: {kicker: 'SORT SUPPLIERS BY', value: 'LANDED COST', right: 'product + shipping\n+ duty + fees\n+ payment fee'},
  footer: 'Supplier Sourcing System · example figures',
};

const red = (s: string) => s.split(/(\[[^\]]+\])/).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: C.red}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>);

export const Pin: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.white, fontFamily: FONT}}>
    {PIN.example && <div style={{position: 'absolute', left: 60, top: 56, fontSize: 24, fontWeight: 800, letterSpacing: 3, background: C.white, color: C.bg, padding: '8px 14px', borderRadius: 8}}>EXAMPLE FIGURES</div>}
    <div style={{position: 'absolute', left: 60, top: 120, width: 880, fontSize: 84, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3}}>{PIN.title.map((l, i) => <div key={i}>{red(l)}</div>)}</div>
    <div style={{position: 'absolute', left: 60, top: 345, fontSize: 34, fontWeight: 600, color: '#b9b0aa'}}>{PIN.sub}</div>
    {PIN.rows.map((r, i) => {
      const bad = r.tone === 'bad';
      return (
        <div key={i} style={{position: 'absolute', left: 60, top: 425 + i * 140, width: 880, height: 124, borderRadius: 24, padding: '18px 30px',
          border: `3px solid ${bad ? C.red : C.line}`, background: bad ? 'rgba(48,16,17,.95)' : C.panel, boxShadow: bad ? '0 0 50px rgba(229,56,59,.3)' : 'none'}}>
          <div style={{fontSize: 40, fontWeight: 900}}>{r.label}</div>
          <div style={{position: 'absolute', right: 30, top: 20, fontSize: 42, fontWeight: 800, color: bad ? C.red : r.tone === 'mid' ? C.white : C.green}}>{r.value}</div>
          <div style={{fontSize: 26, fontWeight: 700, color: bad ? '#f0a3a4' : C.muted, marginTop: 4}}>{r.note}</div>
        </div>
      );
    })}
    <div style={{position: 'absolute', left: 60, top: 1015, width: 880, height: 240, borderRadius: 28, background: C.white, color: C.bg, padding: '34px 40px'}}>
      <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 3, color: '#5c5552'}}>{PIN.box.kicker}</div>
      <div style={{fontSize: 70, fontWeight: 900, letterSpacing: -3, lineHeight: 1.15, color: '#1c9a4f'}}>{PIN.box.value}</div>
      <div style={{position: 'absolute', right: 40, top: 56, fontSize: 30, fontWeight: 700, textAlign: 'right', color: '#5c5552', lineHeight: 1.3, whiteSpace: 'pre-line'}}>{PIN.box.right}</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 60, borderTop: `2px solid ${C.line}`, paddingTop: 28, display: 'flex', alignItems: 'center', gap: 22}}>
      <Logo width={84} />
      <div><div style={{fontSize: 28, fontWeight: 800}}>{PIN.footer}</div><div style={{fontSize: 28, fontWeight: 600, color: '#b9b0aa', marginTop: 4}}>cerberusvault.gumroad.com</div></div>
    </div>
  </AbsoluteFill>
);
