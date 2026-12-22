import { useMemo, useState } from 'react';
import { checkBill } from './checkBill.js';
import { SAMPLES, blankBill } from './samples.js';
import { readBill } from './readBill.js';
import Upload from './components/Upload.jsx';
import BillForm from './components/BillForm.jsx';
import Result from './components/Result.jsx';
import Complaint from './components/Complaint.jsx';
import History from './components/History.jsx';
import HowItWorks from './components/HowItWorks.jsx';

const KEY = 'nyayabill-history';
const loadHistory = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
const go = id => document.getElementById(id)?.scrollIntoView();

export default function App() {
  const [bill, setBill] = useState(() => SAMPLES[0]());
  const [ignored, setIgnored] = useState([]);
  const [lang, setLang] = useState('en');
  const [history, setHistory] = useState(loadHistory);
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const res = useMemo(() => checkBill(bill, ignored), [bill, ignored]);

  const open = (b, ign = []) => { setBill(b); setIgnored(ign); };
  const keep = list => {
    setHistory(list);
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
  };
  const upload = async file => {
    setBusy(true);
    setMessage('Reading your bill. This can take a few seconds.');
    try {
      open(await readBill(file));
      setMessage('Bill read. Match the items below with your paper bill.');
      go('review');
    } catch (e) { setMessage(e.message); }
    setBusy(false);
  };

  return (
    <>
      <Upload bill={bill} res={res} busy={busy} message={message} onPhoto={upload}
        onBlank={() => { setMessage(''); open(blankBill()); go('review'); }}
        onSample={n => { setMessage(''); open(SAMPLES[n]()); }} />
      <BillForm bill={bill} onChange={setBill} />
      <Result res={res} lang={lang} setLang={setLang} ignored={ignored} setIgnored={setIgnored}
        onSave={() => keep([{ id: Date.now(), bill, ignored, over: res.over, total: res.total }, ...history])} />
      <Complaint bill={bill} res={res} lang={lang} />
      <History list={history} onOpen={h => { open(h.bill, h.ignored); go('result'); }} onDelete={id => keep(history.filter(h => h.id !== id))} />
      <HowItWorks />
      <footer><div className="in">Smart Bill Checker: AI-based bill verification and overcharge detection system. College project. Not legal advice.</div></footer>
    </>
  );
}
