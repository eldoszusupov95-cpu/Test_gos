import { SUBJECTS } from '../data/allData';

export default function Tabs({ active, onSelect, counts }) {
  return (
    <nav style={{
      display:'flex', overflowX:'auto', background:'#161b22',
      borderBottom:'1px solid #21262d', padding:'0 12px', gap:2,
      position:'sticky', top:0, zIndex:100,
      scrollbarWidth:'none', msOverflowStyle:'none',
    }}>
      {SUBJECTS.map(s => (
        <button key={s.id} onClick={() => onSelect(s.id)}
          style={{
            flexShrink:0, padding:'13px 16px', cursor:'pointer',
            fontSize:13, fontWeight:600, border:'none', background:'none',
            color: active===s.id ? '#f0a500' : '#8b949e',
            borderBottom: active===s.id ? '3px solid #f0a500' : '3px solid transparent',
            transition:'all 0.2s', whiteSpace:'nowrap', letterSpacing:'0.2px',
          }}>
          {s.label}
          <span style={{
            display:'inline-block', marginLeft:6,
            background:'rgba(240,165,0,0.15)', color:'#f0a500',
            fontSize:11, fontWeight:700, padding:'1px 7px', borderRadius:20,
          }}>{counts[s.id] || 0}</span>
        </button>
      ))}
    </nav>
  );
}
