export default function Header({ total }) {
  return (
    <header style={{
      background: 'linear-gradient(135deg, #0d1117 0%, #1a0a2e 50%, #0d1117 100%)',
      borderBottom: '2px solid #f0a500',
      padding: '28px 20px 20px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position:'absolute',inset:0,
        background:'radial-gradient(ellipse at 50% 0%, rgba(240,165,0,0.12) 0%, transparent 70%)',
        pointerEvents:'none'
      }}/>
      <h1 style={{
        fontFamily:"'Playfair Display', serif",
        fontSize:'clamp(20px, 5vw, 38px)',
        fontWeight:900,
        color:'#f0a500',
        letterSpacing:'-0.5px',
        textShadow:'0 0 40px rgba(240,165,0,0.3)',
        position:'relative',
        margin:0,
      }}>
        🎓 Мамлекеттик Сынак — Туура Жооптор
      </h1>
      <p style={{color:'#8b949e', marginTop:8, fontSize:13, position:'relative'}}>
        Бардык файлдардагы суроолор жана туура жооптор · <strong style={{color:'#f0a500'}}>{total}</strong> суроо
      </p>
    </header>
  );
}
