/** Pinterest pin 1000x1500 — rendered as a still. The scheduled task edits PIN per day. */
import {AbsoluteFill} from 'remotion';
import {C, FONT} from './brand';
import {Logo} from './components/Logo';

const PIN = {
  example: true,
  title: ['3 creators. 3 codes.', 'Who gets [rebooked?]'],
  sub: 'Creator deals judged by code orders · example',
  rows: [
    {label: 'Maya · $350 · 2 posts', value: 'REBOOK', note: '26 code orders · 3.07x ROAS', tone: 'good'},
    {label: 'Jonny · $500 · 1 post', value: 'TEST AGAIN', note: '9 orders · 0.74x · one post is not a verdict: new hook', tone: 'mid'},
    {label: 'Lena · $200 · 3 posts', value: 'DROP', note: '2 orders · 0.41x after three tries', tone: 'bad'},
    {label: 'Follow-ups, overdue first', value: '', note: 'Jonny brief 3 days late → Maya rebook today → Lena next week', tone: 'mid'},
  ],
  box: {kicker: 'THE RULE · EXAMPLE', value: 'Codes win.', size: 100, right: 'Judge creators\nby orders,\nnot followers.'},
  footer: 'Influencer & UGC Outreach CRM · example figures',
};

const red = (s: string) => s.split(/(\[[^\]]+\])/).map((p, i) => p.startsWith('[') ? <span key={i} style={{color: C.red}}>{p.slice(1, -1)}</span> : <span key={i}>{p}</span>);

export const Pin: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, color: C.white, fontFamily: FONT}}>
    {PIN.example && <div style={{position: 'absolute', left: 60, top: 56, fontSize: 24, fontWeight: 800, letterSpacing: 3, background: C.white, color: C.bg, padding: '8px 14px', borderRadius: 8}}>EXAMPLE FIGURES</div>}
    <div style={{position: 'absolute', left: 60, top: 120, width: 880, fontSize: 72, fontWeight: 900, lineHeight: 1.05, letterSpacing: -3}}>{PIN.title.map((l, i) => <div key={i}>{red(l)}</div>)}</div>
    <div style={{position: 'absolute', left: 60, top: 345, fontSize: 34, fontWeight: 600, color: '#b9b0aa'}}>{PIN.sub}</div>
    {PIN.rows.map((r, i) => {
      const bad = r.tone === 'bad'; const good = r.tone === 'good';
      return (
        <div key={i} style={{position: 'absolute', left: 60, top: 425 + i * 140, width: 880, height: 124, borderRadius: 24, padding: '18px 30px',
          border: `3px solid ${good ? C.green : bad ? C.red : C.line}`, background: good ? 'rgba(16,40,24,.95)' : bad ? 'rgba(40,16,18,.95)' : C.panel, boxShadow: good ? '0 0 50px rgba(94,227,143,.3)' : 'none'}}>
          <div style={{fontSize: 40, fontWeight: 900}}>{r.label}</div>
          <div style={{position: 'absolute', right: 30, top: 20, fontSize: 42, fontWeight: 800, color: bad ? C.red : r.tone === 'mid' ? C.white : C.green}}>{r.value}</div>
          <div style={{fontSize: 26, fontWeight: 700, color: good ? '#a8f0c2' : C.muted, marginTop: 4}}>{r.note}</div>
        </div>
      );
    })}
    <div style={{position: 'absolute', left: 60, top: 1015, width: 880, height: 240, borderRadius: 28, background: C.white, color: C.bg, padding: '34px 40px'}}>
      <div style={{fontSize: 34, fontWeight: 800, letterSpacing: 3, color: '#5c5552'}}>{PIN.box.kicker}</div>
      <div style={{fontSize: PIN.box.size ?? 110, fontWeight: 900, letterSpacing: -4, lineHeight: 1.05, color: '#c62f32'}}>{PIN.box.value}</div>
      <div style={{position: 'absolute', right: 40, top: 70, fontSize: 34, fontWeight: 700, textAlign: 'right', color: '#5c5552', lineHeight: 1.3, whiteSpace: 'pre-line'}}>{PIN.box.right}</div>
    </div>
    <div style={{position: 'absolute', left: 60, right: 60, bottom: 60, borderTop: `2px solid ${C.line}`, paddingTop: 28, display: 'flex', alignItems: 'center', gap: 22}}>
      <Logo width={84} />
      <div><div style={{fontSize: 28, fontWeight: 800}}>{PIN.footer}</div><div style={{fontSize: 28, fontWeight: 600, color: '#b9b0aa', marginTop: 4}}>cerberusvault.gumroad.com</div></div>
    </div>
  </AbsoluteFill>
);
