import { useState } from 'react';

export default function QuestionCard({ item, index }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div style={{
      background:'#161b22', border:'1px solid ' + (open ? 'rgba(240,165,0,0.4)' : '#21262d'),
      borderRadius:10, marginBottom:12, overflow:'hidden',
      transition:'border-color 0.2s',
    }}>
      {/* Question row */}
      <div onClick={() => setOpen(!open)} style={{
        padding:'13px 18px', fontWeight:600, fontSize:14,
        cursor:'pointer', display:'flex', justifyContent:'space-between',
        alignItems:'flex-start', gap:12, userSelect:'none',
      }}>
        <span style={{color:'#f0a500', fontWeight:700, fontSize:13, flexShrink:0, marginTop:1}}>
          {index + 1}.
        </span>
        <span style={{flex:1}}>{item.q}</span>
        <span style={{
          flexShrink:0, color:'#8b949e', fontSize:12, marginTop:2,
          transform: open ? 'rotate(180deg)' : 'none', transition:'transform 0.2s'
        }}>▼</span>
      </div>

      {/* Answer area */}
      {open && item.type === 'open' && (
        <div style={{padding:'0 18px 16px'}}>
          <div style={{
            background:'#0d2818', border:'1px solid #2ea043',
            borderRadius:8, padding:'12px 16px', color:'#7ee787', fontWeight:600,
          }}>
            <div style={{fontSize:11, textTransform:'uppercase', letterSpacing:'1px', color:'#2ea043', marginBottom:4, fontWeight:700}}>
              ✓ Туура жооп
            </div>
            {item.a}
          </div>
        </div>
      )}

      {open && item.type === 'choice' && (
        <div style={{padding:'0 18px 16px', display:'flex', flexDirection:'column', gap:6}}>
          {item.choices.map((c, i) => {
            const isCorrect = i === item.correct;
            const isSelected = selected === i;
            let bg = 'rgba(255,255,255,0.02)';
            let border = '#30363d';
            let color = '#8b949e';
            if (selected !== null) {
              if (isCorrect) { bg='#0d2818'; border='#2ea043'; color='#7ee787'; }
              else if (isSelected) { bg='#2d0f0f'; border='#f85149'; color='#f85149'; }
            }
            return (
              <div key={i} onClick={() => !selected && setSelected(i)} style={{
                padding:'9px 14px', borderRadius:6, border:'1px solid ' + border,
                fontSize:13, color, background:bg, cursor: selected ? 'default' : 'pointer',
                fontWeight: isCorrect && selected!==null ? 600 : 400,
                transition:'all 0.2s',
              }}>
                {selected !== null && isCorrect ? '✓ ' : isSelected && !isCorrect ? '✗ ' : ''}{c}
              </div>
            );
          })}
          {selected !== null && (
            <button onClick={() => setSelected(null)} style={{
              marginTop:4, alignSelf:'flex-start', background:'rgba(240,165,0,0.1)',
              border:'1px solid rgba(240,165,0,0.3)', color:'#f0a500', borderRadius:6,
              padding:'5px 12px', fontSize:12, cursor:'pointer', fontFamily:'inherit',
            }}>Кайра аракет кыл</button>
          )}
        </div>
      )}
    </div>
  );
}
