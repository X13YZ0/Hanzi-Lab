import { useEffect, useRef, useState } from 'react';
import HanziWriter from 'hanzi-writer';

function WritePractice() {
  const [character, setCharacter] = useState('永');
  const writerRef = useRef<HanziWriter | null>(null);
  const charDivRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (charDivRef.current && writerRef.current) {
      writerRef.current.setCharacter(character);
      writerRef.current.animateCharacter();
    }
  }, [character]);

  useEffect(() => {
    if (charDivRef.current) {
      writerRef.current = HanziWriter.create(charDivRef.current, character, {
        width: 200,
        height: 200,
        showCharacter: false,
        strokeAnimationSpeed: 1.5,
      });
    }
    return () => {
      writerRef.current?.destroy();
    };
  }, []);

  return (
    <div className="write-practice">
      <h2 style={{ fontFamily: 'var(--font-serif)', fontWeight: 700 }}>🖌️ ฝึกเขียนอักษร</h2>
      <p style={{ color: 'var(--text-muted)' }}>พิมพ์ตัวอักษร หรือเลือกจากคลัง</p>
      <input
        type="text"
        value={character}
        onChange={(e) => setCharacter(e.target.value.trim().slice(0,1) || '永')}
        maxLength={1}
        placeholder="อักษร"
        style={{
          fontSize: '1.2rem', padding: '0.4rem', width: '80px', textAlign: 'center',
          border: '1px solid var(--border)', borderRadius: '8px', fontFamily: 'var(--font-serif)'
        }}
      />
      <div className="hanzi-writer-container">
        <div ref={charDivRef} />
        <div className="canvas-box">
          <span style={{ fontFamily: 'var(--font-serif)' }}>ฝึกเขียนที่นี่</span>
        </div>
      </div>
    </div>
  );
}

export default WritePractice;