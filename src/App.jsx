import { useState, useMemo } from 'react';
import Header from './components/Header';
import Tabs from './components/Tabs';
import Panel from './components/Panel';
import { SUBJECTS, DATA } from './data/allData';

export default function App() {
  const [activeTab, setActiveTab] = useState('geo1');

  const counts = useMemo(() => {
    const c = {};
    SUBJECTS.forEach(s => { c[s.id] = DATA[s.id]?.length || 0; });
    return c;
  }, []);

  const total = useMemo(() => Object.values(counts).reduce((a,b)=>a+b,0), [counts]);

  const activeSubject = SUBJECTS.find(s => s.id === activeTab);

  return (
    <div>
      <Header total={total} />
      <Tabs active={activeTab} onSelect={setActiveTab} counts={counts} />
      <Panel
        key={activeTab}
        items={DATA[activeTab] || []}
        label={activeSubject?.label || ''}
      />
      <footer style={{
        textAlign:'center', padding:'24px', color:'#8b949e',
        fontSize:12, borderTop:'1px solid #21262d', marginTop:20,
      }}>
        Мамлекеттик Сынак · 2024–2025 окуу жылы · Бардык укуктар корголгон
      </footer>
    </div>
  );
}
