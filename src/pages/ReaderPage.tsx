import { useState } from 'react';
import ChineseReader from '../components/ChineseReader';
import FullTranslation from '../components/FullTranslation';

type Tab = 'explorer' | 'full';

function ReaderPage() {
  const [activeTab, setActiveTab] = useState<Tab>('explorer');

  return (
    <div>
      <h1 style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
        📚 ห้องอ่านหนังสือจีน
      </h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontStyle: 'italic' }}>
        อ่านบทกวี เรื่องสั้น และฝึกภาษาจีนไปพร้อมกัน
      </p>

      <div className="tabs">
        <button
          className={`tab ${activeTab === 'explorer' ? 'active' : ''}`}
          onClick={() => setActiveTab('explorer')}
        >
          🔍 สำรวจคำศัพท์
        </button>
        <button
          className={`tab ${activeTab === 'full' ? 'active' : ''}`}
          onClick={() => setActiveTab('full')}
        >
          🌐 แปลทั้งหน้า
        </button>
      </div>

      <div className="card">
        {activeTab === 'explorer' ? <ChineseReader /> : <FullTranslation />}
      </div>
    </div>
  );
}

export default ReaderPage;