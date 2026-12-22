import { useState } from 'react';
import { item } from '../samples.js';

const TOP = [['shop', 'Restaurant'], ['no', 'Bill number'], ['date', 'Date']];
const COLS = [['name', 'Item'], ['qty', 'Qty'], ['rate', 'Price ₹'], ['amt', 'Total ₹']];
const SUMS = [['sub', 'Subtotal ₹'], ['disc', 'Discount ₹'], ['svc', 'Service charge ₹'], ['rate', 'GST %, CGST + SGST'], ['gst', 'GST ₹, CGST + SGST'], ['total', 'Grand total ₹']];

export default function BillForm({ bill, onChange }) {
  const [removed, setRemoved] = useState(null);
  const set = (k, v) => onChange({ ...bill, [k]: v });
  const setItem = (id, k, v) => set('items', bill.items.map(i => (i.id === id ? { ...i, [k]: v } : i)));
  const remove = n => { setRemoved({ n, it: bill.items[n] }); set('items', bill.items.filter((_, x) => x !== n)); };
  const undo = () => { const a = [...bill.items]; a.splice(removed.n, 0, removed.it); set('items', a); setRemoved(null); };
  const field = ([k, l], decimal) => <label className="f" key={k}>{l}<input id={k} inputMode={decimal ? 'decimal' : undefined} value={bill[k] ?? ''} onChange={e => set(k, e.target.value)} /></label>;
  return (
    <section className="band" id="review"><div className="in">
      <div className="head"><h2>Match this with your paper bill</h2><p>AI can misread a blurry photo. Correct anything that is different and the result updates as you type.</p></div>
      <div className="meta">{TOP.map(f => field(f, false))}</div>
      <div id="items">{bill.items.map((i, n) => (
        <div className="it" key={i.id}>
          {COLS.map(([k, l]) => <label className="f" key={k}>{l}<input inputMode={k === 'name' ? undefined : 'decimal'} value={i[k] ?? ''} onChange={e => setItem(i.id, k, e.target.value)} /></label>)}
          <button aria-label={`Remove ${i.name || 'item'}`} onClick={() => remove(n)}>Remove</button>
        </div>))}
      </div>
      <div className="row"><button onClick={() => set('items', [...bill.items, item()])}>Add item</button>{removed && <button onClick={undo}>Undo remove</button>}</div>
      <div className="sums">{SUMS.map(f => field(f, true))}</div>
    </div></section>
  );
}
