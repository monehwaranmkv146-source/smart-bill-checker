let uid = 0;
export const item = (name = '', qty = 1, rate = '', amt = '') => ({ id: `i${Date.now()}-${uid++}`, name, qty, rate, amt });
const I = item;

export const blankBill = () => ({ shop: '', no: '', date: '', items: [item()], sub: '', disc: '', svc: '', rate: '', gst: '', total: '' });

// Made-up bills for the demo.
export const SAMPLES = [
()=>({sample:1,shop:'Sri Annam Mess',no:'1047',date:'20-12-2026',items:[I('Meals',2,120,240),I('Masala dosa',3,80,260),I('Filter coffee',2,30,60),I('Parotta',4,20,80),I('Filter coffee',2,30,60),I('Water bottle',1,20,20)],sub:720,disc:'',svc:72,rate:5,gst:47.5,total:860}),
()=>({sample:1,shop:'Marina Grill House',no:'B-318',date:'19-12-2026',items:[I('Chicken biryani',2,240,480),I('Paneer tikka',1,220,220),I('Lime soda',3,60,180)],sub:880,disc:'',svc:88,rate:5,gst:48.4,total:1016}),
()=>({sample:1,shop:'Kovai Tiffin Corner',no:'562',date:'21-12-2026',items:[I('Idli',2,40,80),I('Pongal',1,70,70),I('Tea',2,15,30)],sub:180,disc:'',svc:'',rate:5,gst:9,total:189})];
