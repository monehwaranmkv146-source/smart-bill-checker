import { useEffect, useState } from 'react';
import { TEXT, rs } from '../text.js';

export default function Result({ res, lang, setLang, ignored, setIgnored, onSave }) {
  const t = TEXT[lang];
  const [saved, setSaved] = useState('');
  useEffect(() => setSaved(''), [res]);
  const empty = !res.total && !res.issues.length;
  const max = Math.max(res.total, res.fair, 1);
  const toggle = k => setIgnored(ignored.includes(k) ? ignored.filter(x => x !== k) : [...ignored, k]);
  return (
    <section className="band sun" id="result"><div className="in">
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 26 }}>
        <h2 id="verdict">{empty ? t.emp[0] : t.v(res.live.length)}</h2>
        <div className="lang" role="group" aria-label="Language of the result and letter">
          {[['en', 'English'], ['ta', 'தமிழ்']].map(([k, l]) => <button key={k} lang={k} aria-pressed={lang === k} onClick={() => setLang(k)}>{l}</button>)}
        </div>
      </div>
      <div className="res">
        <div>
          <p>{res.over < 0 ? t.un : t.ov}</p><p className="big" id="over">{rs(Math.abs(res.over))}</p>
          {[['p', t.p, res.total], ['', t.f, res.fair]].map(([k, l, v]) => <div key={l} className={'bar ' + k}><span>{l}<b>{rs(v)}</b></span><i style={{ width: `${(v / max) * 100}%` }} /></div>)}
          <p className="small" style={{ marginTop: 14 }}>These are possible issues, so please verify them with the restaurant. The estimate includes GST on the extra amounts.</p>
          <button className="go" id="save" style={{ marginTop: 16 }} onClick={() => setSaved(onSave() ? 'Saved below.' : 'This browser could not keep the bill.')}>Save to history</button>
          <p className="small" role="status">{saved}</p>
        </div>
        <div id="issues">
          {!res.issues.length && <div className="iss"><h3>{empty ? t.emp[1] : t.none[0]}</h3><p>{!empty && t.none[1]}</p></div>}
          {res.issues.map(x => {
            const [h, p] = t[x.type](x.d), on = !ignored.includes(x.key);
            return <div key={x.key} className={'iss' + (on ? '' : ' off')}>
              <div className="t"><h3>{h}</h3><b>{rs(Math.abs(x.extra))} {x.extra < 0 ? t.less : t.extra}</b></div><p>{p}</p>
              <label><input type="checkbox" checked={on} onChange={() => toggle(x.key)} />{t.keep}</label>
            </div>;
          })}
        </div>
      </div>
    </div></section>
  );
}
