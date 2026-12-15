/** Pinterest pin 1000x1500 — rendered as a still. The scheduled task edits PIN per day. */
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './brand';
import {Logo} from './components/Logo';

const PIN = {
  example: true,
  title: ['Cheaper clicks?', 'Try a [bigger basket.]'],
  sub: 'One $39.99 order + a $12 add-on, same ad',
  rows: [
    {label: 'One $39.99 order, after costs', value: '$10.13', note: 'product+ship 12.70 · fees 2.66 · other 0.50 · ads 14.00', tone: 'mid'},
    {label: '+ $12 add-on in the same cart', value: '+$8.20', note: '12.00 − 3.00 cost − 0.80 fees · $0 extra ad spend', tone: 'good'},
    {label: 'Same +$8.20 via cheaper ads', value: '−59%', note: 'cost per purchase would need $14.00 → $5.80', tone: 'bad'},
    {label: 'Profit per order formula', value: 'price − all', note: 'price − product − shipping − fees − refunds − ads', tone: 'mid'},
  ],
  box: {kicker: 'SAME $14 AD · YOU KEEP', value: '$18.33', right: 'per order\nwith the add-on.\nWas $10.13.'},
  footer: 'Store Profit OS · example figures',
};

const red = (s: string) => s.split(/(\[[^\]]+\])/).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: C.red}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>);

export const Pin: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.white, fontFamily: FONT}}>
    {PIN.example && <div style={{position: 'absolute', left: 60, top: 56, fontSize: 24, fontWeight: 800, letterSpacing: 3, background: C.white, color: C.bg, padding: '8px 14px', borderRadius: 8}}>EXAMPLE FIGURES</div>}
    <div style={{position: 'absolute', left: 60, top: 120, width: 880, fontSize: 76, fontWeight: 900, lineHeight: 1.05, letterSpacing: -3}}>{PIN.title.map((l, i) => <div key={i}>{red(l)}</div>)}</div>
    <div style={{position: 'absolute', left: 60, top: 345, fontSize: 34, fontWeight: 600, color: '#b9b0aa'}}>{PIN.sub}</div>
    {PIN.rows.map((r, i) => {
      const bad = r.tone === 'bad'; const good = r.tone === 'good';
      return (
        <div key={i} style={{position: 'absolute', left: 60, top: 425 + i * 140, width: 880, height: 124, borderRadius: 24, padding: '18px 30px',
          border: `3px solid ${good ? C.green : C.line}`, background: good ? 'rgba(16,40,24,.95)' : C.panel, boxShadow: good ? '0 0 50px rgba(94,227,143,.3)' : 'none'}}>
          <div style={{fontSize: 40, fontWeight: 900}}>{r.label}</div>
          <div style={{position: 'absolute', right: 30, top: 20, fontSize: 42, fontWeight: 800, color: bad ? C.red : r.tone === 'mid' ? C.white : C.green}}>{r.value}</div>
          <div style={{fontSize: 26, fontWeight: 700, color: good ? '#a8f0c2' : C.muted, marginTop: 4}}>{r.note}</div>
        </div>
      );
    })}
    <div style={{position: 'absolute', left: 60, top: 1015, width: 880, height: 240, borderRadius: 28, background: C.white, color: C.bg, padding: '34px 40px'}}>
      <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 3, color: '#5c5552'}}>{PIN.box.kicker}</div>
      <div style={{fontSize: 110, fontWeight: 900, letterSpacing: -4, lineHeight: 1.05, color: '#1c9a4f'}}>{PIN.box.value}</div>
      <div style={{position: 'absolute', right: 40, top: 70, fontSize: 34, fontWeight: 700, textAlign: 'right', color: '#5c5552', lineHeight: 1.3, whiteSpace: 'pre-line'}}>{PIN.box.right}</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 60, borderTop: `2px solid ${C.line}`, paddingTop: 28, display: 'flex', alignItems: 'center', gap: 22}}>
      <Logo width={84} />
      <div><div style={{fontSize: 28, fontWeight: 800}}>{PIN.footer}</div><div style={{fontSize: 28, fontWeight: 600, color: '#b9b0aa', marginTop: 4}}>cerberusvault.gumroad.com</div></div>
    </div>
  </AbsoluteFill>
);
