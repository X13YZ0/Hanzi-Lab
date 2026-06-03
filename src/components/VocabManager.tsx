import { useState } from 'react';
import { type VocabWord, getAllVocab, removeVocab, updateSRS } from '../services/vocabStore';

function VocabManager() {
  const [vocabList, setVocabList] = useState<VocabWord[]>(getAllVocab());

  const refresh = () => setVocabList(getAllVocab());

  const handleDelete = (word: string) => {
    if (confirm('ลบคำนี้ออกจากคลัง?')) {
      removeVocab(word);
      refresh();
    }
  };

  const handleSRS = (word: string, known: boolean) => {
    updateSRS(word, known);
    refresh();
  };

  const sorted = [...vocabList].sort((a, b) => new Date(a.nextReviewDate).getTime() - new Date(b.nextReviewDate).getTime());

  return (
    <div>
      <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>⭐ คลังคำศัพท์ของฉัน</h2>
      {vocabList.length === 0 && <p style={{ color: 'var(--text-muted)' }}>ยังไม่มีคำศัพท์ที่บันทึก</p>}
      <ul className="vocab-list">
        {sorted.map((v) => (
          <li key={v.word} className="vocab-item">
            <div style={{ fontSize: '1.8rem', fontFamily: 'var(--font-serif)', fontWeight: 700 }}>{v.word}</div>
            <div style={{ color: 'var(--text-muted)' }}>{v.pinyin}</div>
            <div>{v.meanings.join(', ')}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              SRS ระดับ {v.srsLevel} | ทบทวน: {new Date(v.nextReviewDate).toLocaleDateString()}
            </div>
            <div className="vocab-actions">
              <button onClick={() => handleSRS(v.word, true)}>✅ รู้แล้ว</button>
              <button onClick={() => handleSRS(v.word, false)}>❌ ยังไม่รู้</button>
              <button onClick={() => handleDelete(v.word)}>🗑️ ลบ</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default VocabManager;