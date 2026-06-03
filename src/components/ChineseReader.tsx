import { useState } from 'react';
import { pinyin } from 'pinyin-pro';
import PopupCard from './PopupCard';
import { smartLookup } from '../services/lookupService';

function ChineseReader() {
  const [input, setInput] = useState('');
  const [selected, setSelected] = useState<{
    word: string;
    pinyin: string;
    meaning: string;
    source: string;
    x: number;
    y: number;
  } | null>(null);
  const [loadingAI, setLoadingAI] = useState(false);

  const chars = [...input.trim()];
  const items = chars.map(ch => {
    const isChinese = /\p{Script=Han}/u.test(ch);
    let py = '';
    if (isChinese) {
      try { py = pinyin(ch, { toneType: 'symbol' }); } catch {}
    }
    return { char: ch, pinyin: py };
  });

  const handleCharClick = async (char: string, event: React.MouseEvent) => {
    if (!/\p{Script=Han}/u.test(char)) return;
    setSelected(null);
    setLoadingAI(true);
    try {
      const result = await smartLookup(char);
      if (result) {
        let py = result.pinyin;
        if (!py) { try { py = pinyin(char, { toneType: 'symbol' }); } catch {} }
        setSelected({
          word: char,
          pinyin: py || '',
          meaning: result.meaning,
          source: result.source,
          x: event.clientX,
          y: event.clientY,
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div>
      <textarea
        className="reader-textarea"
        rows={5}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="วางข้อความภาษาจีน เช่น 静夜思 หรือ บทกวี..."
      />
      <div style={{ fontSize: '1.8rem', lineHeight: 2.6, marginTop: '1.2rem', fontFamily: 'var(--font-serif)' }}>
        {items.map((item, i) => (
          <span
            key={i}
            className="word-span"
            onClick={(e) => handleCharClick(item.char, e)}
            style={{ whiteSpace: 'pre-wrap' }}
          >
            {item.pinyin ? (
              <ruby>
                {item.char}
                <rt style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{item.pinyin}</rt>
              </ruby>
            ) : (
              <>{item.char}</>
            )}
          </span>
        ))}
      </div>
      {loadingAI && <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--text-muted)' }}>⏳ ถามปราชญ์อักษร...</div>}
      {selected && (
        <PopupCard
          word={selected.word}
          pinyin={selected.pinyin}
          meaning={selected.meaning}
          source={selected.source}
          position={{ x: selected.x, y: selected.y }}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

export default ChineseReader;