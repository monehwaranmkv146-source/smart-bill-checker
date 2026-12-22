import { useState } from 'react';
import { r2 } from '../checkBill.js';
import { rs } from '../text.js';

export default function History({ list, onOpen, onDelete }) {
  const [sure, setSure] = useState(null);
  const sum = r2(list.reduce((a, h) => a + Math.max(0, h.over), 0));
  return (
    <section className="band" id="history" style={{ background: 'var(--soft)' }}><div className="in">
      <div className="head"><h2>Saved bills</h2><p id="hsum">{list.length ? `${list.length} saved, with ${rs(sum)} in possible overcharges. Kept in this browser only.` : 'Nothing saved yet. Check a bill, then press Save to history. Bills stay in this browser only.'}</p></div>
      {list.map(h => (
        <div className="h" key={h.id}>
          <p><b>{h.bill.shop || 'Restaurant'}</b><br /><span className="small">{h.bill.date} · {rs(h.total)} · {h.over > 0 ? `${rs(h.over)} extra` : 'no overcharge'}</span></p>
          <button onClick={() => onOpen(h)}>Open</button>
          <button onClick={() => (sure === h.id ? onDelete(h.id) : setSure(h.id))}>{sure === h.id ? 'Sure?' : 'Delete'}</button>
        </div>))}
    </div></section>
  );
}
