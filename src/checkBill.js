export const num=v=>{const s=String(v??'').replace(/[₹,\s]/g,'');return s===''||!isFinite(s)?null:+s};
export const r2 = n=>Math.round((n+Number.EPSILON)*100)/100;

// Fixed rules, no AI: returns the issues, the expected total and the possible overcharge.
export function checkBill(b,ign=[]){
  const L=b.items.map(i=>({id:i.id,name:String(i.name||'').trim(),q:num(i.qty),r:num(i.rate),a:num(i.amt)})),out=[],seen={},off=k=>ign.includes(k);
  const add=(key,type,line,extra,d)=>out.push({key,type,line,extra:r2(extra),d});
  let sumA=0,fairSum=0;
  for(const i of L){
    const calc=i.q!=null&&i.r!=null?r2(i.q*i.r):null,a=i.a??calc??0;sumA+=a;let f=a;
    if(calc!=null&&i.a!=null&&Math.abs(a-calc)>.05){add('m'+i.id,'math',i.id,a-calc,{name:i.name,q:i.q,r:i.r,a,calc});if(!off('m'+i.id))f=calc}
    const k=i.name.toLowerCase().replace(/\s+/g,' ')+'|'+i.r+'|'+i.q;
    if(i.name&&seen[k]&&a>0){add('d'+i.id,'dup',i.id,f,{name:i.name});if(!off('d'+i.id))f=0}
    seen[k]=1;fairSum+=f}
  sumA=r2(sumA);const sub=num(b.sub)??sumA,disc=num(b.disc)??0,svc=num(b.svc)??0,rate=num(b.rate),gst=num(b.gst)??0,total=num(b.total);
  if(Math.abs(sub-sumA)>.05){add('sub','sub','sub',sub-sumA,{sub,sumA});if(off('sub'))fairSum+=sub-sumA}
  if(svc>0)add('svc','svc','svc',svc,{svc});
  const base=sub-disc+svc,want=rate!=null?r2(base*rate/100):null;let er=base>0?gst/base:0;
  if(want!=null){if(Math.abs(gst-want)>.5){add('gst','gst','gst',gst-want,{gst,rate,base,want});if(!off('gst'))er=rate/100}else er=rate/100}
  const calcT=r2(base+gst);let fair=(fairSum-disc+(off('svc')?svc:0))*(1+er);
  if(total!=null&&Math.abs(total-calcT)>1){add('total','total','total',total-calcT,{total,calcT});if(off('total'))fair+=total-calcT}
  const live=out.filter(x=>!off(x.key)),t=total??calcT;
  fair=live.length?r2(Math.max(0,fair)):t;
  return{issues:out,live,total:t,fair,over:r2(t-fair)}}
