import { useEffect, useRef, useState } from 'react';
import { makeLetter } from '../text.js';

export default function Complaint({ bill, res, lang }) {
  const [letter, setLetter] = useState('');
  const [note, setNote] = useState('');
  const box = useRef(null);
  useEffect(() => { setLetter(makeLetter(bill, res, lang)); setNote(''); }, [bill, res, lang]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(letter); setNote('Letter copied.'); }
    catch { box.current.select(); setNote('Copy was blocked. The letter is selected, so copy it from the menu.'); }
  };
  return (
    <section className="band" id="complaint"><div className="in let">
      <div className="head" style={{ alignContent: 'start' }}>
        <h2>Ask for a correction</h2><p>This letter lists only the issues you keep ticked. Edit it before you send it.</p>
        <div className="row" style={{ marginTop: 8 }}><button className="go" onClick={copy}>Copy letter</button><a className="btn" target="_blank" rel="noopener noreferrer" href={'https://wa.me/?text=' + encodeURIComponent(letter)}>Open in WhatsApp</a></div>
        <p className="small" role="status">{note}</p>
        <p className="small">If the restaurant does not help, call the National Consumer Helpline on 1915 or use consumerhelpline.gov.in.</p>
      </div>
      <textarea id="letter" ref={box} aria-label="Complaint letter" value={letter} onChange={e => setLetter(e.target.value)} />
    </div></section>
  );
}
