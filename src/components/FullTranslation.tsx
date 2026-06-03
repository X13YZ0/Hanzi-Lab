import { useState } from 'react';
import { translateTextFull } from '../services/aiService';

interface LinePair {
  chinese: string;
  thai: string;
  explanation: string;
}

function FullTranslation() {
  const [input, setInput] = useState('');
  const [pairs, setPairs] = useState<LinePair[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTranslate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    setPairs([]);
    try {
      const raw = await translateTextFull(input);
      const lines = raw.split('\n').filter(l => l.trim() !== '');
      const sourceLines = input.split('\n').filter(l => l.trim() !== '');
      const result: LinePair[] = [];
      for (let i = 0; i < Math.max(sourceLines.length, lines.length); i++) {
        const source = sourceLines[i] || '';
        let thai = '';
        let explanation = '';
        const translatedLine = lines[i] || '';
        const explIdx = translatedLine.indexOf('คำอธิบาย:');
        if (explIdx !== -1) {
          thai = translatedLine.substring(0, explIdx).trim();
          explanation = translatedLine.substring(explIdx + 6).trim();
        } else {
          thai = translatedLine;
        }
        result.push({ chinese: source, thai, explanation });
      }
      setPairs(result);
    } catch {
      setError('❌ การแปลล้มเหลว');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        className="reader-textarea"
        rows={6}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="วางบทกวีหรือข้อความภาษาจีน..."
      />
      <button
        className="btn btn-primary"
        onClick={handleTranslate}
        disabled={loading}
        style={{ marginTop: '0.8rem' }}
      >
        {loading ? '⏳ กำลังแปล...' : '✨ แปลเป็นไทย'}
      </button>

      {error && <div style={{ color: '#c0392b', marginTop: '1rem' }}>{error}</div>}

      {pairs.length > 0 && (
        <div className="translation-block">
          {pairs.map((pair, idx) => (
            <div className="sentence-row" key={idx}>
              <div className="sentence-chinese">{pair.chinese}</div>
              <div className="sentence-thai">{pair.thai}</div>
              {pair.explanation && (
                <div className="explanation-text">💡 {pair.explanation}</div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FullTranslation;