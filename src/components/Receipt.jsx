import { num } from '../checkBill.js';

const money = v => (num(v) == null ? '' : num(v).toFixed(2));

export default function Receipt({ bill, res }) {
  const bad = new Set(res.live.map(x => x.line));
  const mark = k => (bad.has(k) ? ' bad' : '');
  const rate = num(bill.rate);
  const sums = [['sub', 'Subtotal'], ['disc', 'Discount'], ['svc', 'Service charge'], ['gst', `GST ${rate != null ? rate + '%' : ''}`]];
  return (
    <div className="shadow"><div className="paper">
      <p className="c shop">{bill.shop || 'Restaurant name'}</p>
      <p className="c">{bill.no && `Bill ${bill.no}`} {bill.date}</p><hr />
      <div className="ln"><span>Item</span><span>Qty</span><span>Rate</span><span>Amt</span></div><hr />
      {bill.items.map(i => <div key={i.id} className={'ln' + mark(i.id)}><span>{i.name || 'Item'}</span><span>{i.qty}</span><span>{money(i.rate)}</span><span>{money(i.amt)}</span></div>)}
      <hr />
      {sums.filter(([k]) => num(bill[k])).map(([k, l]) => <div key={k} className={'ln sum' + mark(k)}><span>{l}</span><span>{k === 'disc' ? '-' : ''}{money(bill[k])}</span></div>)}
      <hr />
      <div className={'ln sum tot' + mark('total')}><span>TOTAL</span><span>{money(bill.total)}</span></div>
      {num(bill.total) != null && <div className={'stamp' + (res.live.length ? '' : ' ok')}>{res.live.length ? `${res.live.length} to check` : 'Adds up'}</div>}
    </div></div>
  );
}
