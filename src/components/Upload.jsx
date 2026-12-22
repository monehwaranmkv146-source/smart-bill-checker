import Receipt from './Receipt.jsx';

export default function Upload({ bill, res, busy, message, onPhoto, onBlank, onSample }) {
  const pick = e => { const f = e.target.files[0]; e.target.value = ''; if (f) onPhoto(f); };
  return (
    <header className="band sun" id="top"><div className="in">
      <nav><b className="brand"><img src="/logo.svg" alt="" width="32" height="32" />Smart Bill Checker</b><div><a href="#review">Bill</a><a href="#result">Result</a><a href="#history">History</a></div></nav>
      <div className="hero">
        <div>
          <h1>Is your restaurant bill right?</h1>
          <p>Take a photo of the bill. Smart Bill Checker reads it, checks every sum and marks what looks wrong.</p>
          <div className="row">
            <label className="btn go file">{busy ? 'Reading...' : 'Check my bill'}<input type="file" id="photo" accept="image/*" aria-label="Choose a bill photo" disabled={busy} onChange={pick} /></label>
            <button onClick={onBlank}>Type it in</button>
          </div>
          {message && <p id="msg" role="status">{message}</p>}
          <div className="row samples"><span className="small">Try a sample:</span>
            {['Many mistakes', 'Service charge', 'Correct bill'].map((s, i) => <button key={s} onClick={() => onSample(i)}>{s}</button>)}
          </div>
          <p className="small">Your photo is sent to Groq AI to be read. Smart Bill Checker does not save the photo.</p>
        </div>
        <div><Receipt bill={bill} res={res} />{bill.sample && <p className="small" style={{ textAlign: 'center', marginTop: 12 }}>Sample bill: the shop and prices are made up.</p>}</div>
      </div>
    </div></header>
  );
}
