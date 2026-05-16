import { useState, useMemo } from 'react';
import SearchBar from './SearchBar';
import QuestionCard from './QuestionCard';

export default function Panel({ items, label }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search.trim()) return items;
    const q = search.toLowerCase();
    return items.filter(item =>
      item.q.toLowerCase().includes(q) ||
      (item.a && item.a.toLowerCase().includes(q)) ||
      (item.choices && item.choices.some(c => c.toLowerCase().includes(q)))
    );
  }, [items, search]);

  return (
    <div style={{padding:'24px 16px', maxWidth:860, margin:'0 auto'}}>
      <div style={{
        fontFamily:"'Playfair Display', serif", fontSize:22, fontWeight:700,
        color:'#f0a500', marginBottom:20, paddingBottom:10,
        borderBottom:'1px solid #21262d',
        display:'flex', alignItems:'center', gap:10,
      }}>
        {label}
        <span style={{
          fontSize:13, fontWeight:700, background:'rgba(240,165,0,0.15)',
          color:'#f0a500', padding:'2px 10px', borderRadius:20,
        }}>{filtered.length} / {items.length}</span>
      </div>

      <SearchBar value={search} onChange={setSearch} />

      {filtered.length === 0 && (
        <div style={{textAlign:'center', color:'#8b949e', padding:'40px 0', fontSize:15}}>
          🔍 Суроо табылган жок
        </div>
      )}

      {filtered.map((item, i) => (
        <QuestionCard key={i} item={item} index={i} />
      ))}
    </div>
  );
}
