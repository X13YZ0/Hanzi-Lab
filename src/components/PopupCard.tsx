import { useState } from 'react';
import { addVocab } from '../services/vocabStore';
import { addPersonal } from '../services/personalDictService';

interface PopupCardProps {
  word: string;
  pinyin: string;
  meaning: string;
  source: string;
  position: { x: number; y: number };
  onClose: () => void;
}

function PopupCard({ word, pinyin, meaning, source, position, onClose }: PopupCardProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [customMeaning, setCustomMeaning] = useState('');

  const explIdx = meaning.indexOf('คำอธิบาย:');
  const mainMeaning = explIdx !== -1 ? meaning.substring(0, explIdx).trim() : meaning;
  const explanation = explIdx !== -1 ? meaning.substring(explIdx + 6).trim() : '';

  const handleSave = () => {
    addVocab(word, pinyin, [mainMeaning]);
    alert('บันทึกเข้าคลังศัพท์แล้ว!');
  };

  const handleAddCustom = () => {
    if (customMeaning.trim()) {
      addPersonal(word, customMeaning.trim());
      alert('เพิ่มคำแปลส่วนตัวเรียบร้อย!');
      setShowAddForm(false);
      setCustomMeaning('');
    }
  };

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-card"
        style={{ left: Math.min(position.x, window.innerWidth - 340), top: position.y }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="popup-close" onClick={onClose}>✕</button>
        <div style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 700 }}>{word}</div>
        <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>{pinyin}</div>
        <div style={{ background: '#f9f7f1', borderRadius: '8px', padding: '0.6rem', marginBottom: '0.5rem' }}>
          <div style={{ fontWeight: 600 }}>{mainMeaning}</div>
          {explanation && <div style={{ fontSize: '0.85rem', color: 'var(--matcha-dark)', fontStyle: 'italic', marginTop: '0.2rem' }}>💡 {explanation}</div>}
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '0.8rem' }}>
          {source === 'ai' ? '🤖 AI' : source === 'personal' ? '📝 ของฉัน' : '📚 พจนานุกรม'}
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={handleSave}>⭐ จำ</button>
          {!showAddForm && (
            <button className="btn btn-outline" onClick={() => setShowAddForm(true)}>✏️ แก้ไข</button>
          )}
        </div>
        {showAddForm && (
          <div style={{ marginTop: '0.8rem' }}>
            <input
              type="text"
              value={customMeaning}
              onChange={(e) => setCustomMeaning(e.target.value)}
              placeholder="คำแปลไทยของคุณ..."
              style={{ width: '100%', padding: '0.4rem', borderRadius: '8px', border: '1px solid var(--border)' }}
            />
            <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.4rem' }}>
              <button className="btn btn-primary" onClick={handleAddCustom}>บันทึก</button>
              <button className="btn btn-outline" onClick={() => setShowAddForm(false)}>ยกเลิก</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PopupCard;