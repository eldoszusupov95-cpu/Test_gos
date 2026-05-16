export default function SearchBar({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={e => onChange(e.target.value)}
      placeholder="🔍 Суроо издөө..."
      style={{
        width:'100%', background:'#161b22', border:'1px solid #30363d',
        borderRadius:8, padding:'10px 16px', color:'#e6edf3', fontSize:14,
        marginBottom:20, outline:'none', fontFamily:'inherit',
        transition:'border-color 0.2s',
      }}
      onFocus={e => e.target.style.borderColor='#f0a500'}
      onBlur={e => e.target.style.borderColor='#30363d'}
    />
  );
}
