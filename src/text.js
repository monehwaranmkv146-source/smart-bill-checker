export const rs = n => '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });

// All result and letter text, in English and Tamil.
export const TEXT = {en:{
 math:d=>[`${d.name||'An item'}: the item total is wrong`,`${d.q} × ${rs(d.r)} is ${rs(d.calc)}, but the bill says ${rs(d.a)}.`],
 dup:d=>[`${d.name} appears twice`,'The same item, quantity and price is on the bill more than once.'],
 sub:d=>['The subtotal is wrong',`The items add up to ${rs(d.sumA)}, but the bill says ${rs(d.sub)}.`],
 svc:d=>['A service charge was added',`${rs(d.svc)} was added. A restaurant cannot add a service charge automatically; paying it is your choice.`],
 gst:d=>['The GST amount does not match',`${d.rate}% of ${rs(d.base)} is ${rs(d.want)}, but the bill says ${rs(d.gst)}.`],
 total:d=>['The grand total is wrong',`The amounts on the bill add up to ${rs(d.calcT)}, but the total says ${rs(d.total)}.`],
 emp:['Your result','Fill in the bill above to see the result.'],keep:'Include this issue',less:'less',extra:'extra',v:n=>n?`${n} possible ${n>1?'issues':'issue'} found`:'No issues found',ov:'Possible overcharge',un:'Possible undercharge',p:'Bill total',f:'Expected total',none:['This bill adds up','Item sums, repeated items, service charge, GST and total all passed.'],
 letter:(b,r,l)=>`Subject: Request to correct bill${b.no?' no. '+b.no:''}\n\nDear Manager,\n\nI ate at ${b.shop||'your restaurant'}${b.date?' on '+b.date:''} and checked my bill afterwards. Some amounts do not look right to me:\n\n${l}\n\nBill total: ${rs(r.total)}\nExpected total: ${rs(r.fair)}\nDifference: ${rs(Math.abs(r.over))}\n\nCould you please check this and ${r.over>0?'refund any extra amount':'send me a corrected bill'}? I can share a photo of the bill.\n\nThank you,\n`,
 no:'No issues are ticked, so there is nothing to complain about.'},
ta:{
 math:d=>[`${d.name||'பொருள்'}: கணக்கு தவறு`,`${d.q} × ${rs(d.r)} = ${rs(d.calc)}. ஆனால் பில்லில் ${rs(d.a)} என்று உள்ளது.`],
 dup:d=>[`${d.name} இரண்டு முறை உள்ளது`,'அதே பொருள், அதே அளவு, அதே விலையில் மீண்டும் சேர்க்கப்பட்டுள்ளது.'],
 sub:d=>['கூட்டுத்தொகை தவறு',`பொருட்களின் கூட்டுத்தொகை ${rs(d.sumA)}. ஆனால் பில்லில் ${rs(d.sub)} என்று உள்ளது.`],
 svc:d=>['சேவைக் கட்டணம் சேர்க்கப்பட்டுள்ளது',`${rs(d.svc)} சேர்க்கப்பட்டுள்ளது. உணவகம் சேவைக் கட்டணத்தைத் தானாகச் சேர்க்கக் கூடாது; செலுத்துவது உங்கள் விருப்பம்.`],
 gst:d=>['GST தொகை பொருந்தவில்லை',`${rs(d.base)}-க்கு ${d.rate}% GST ${rs(d.want)}. ஆனால் பில்லில் ${rs(d.gst)} என்று உள்ளது.`],
 total:d=>['மொத்தத் தொகை தவறு',`பில்லில் உள்ள தொகைகளின் கூட்டல் ${rs(d.calcT)}. ஆனால் மொத்தம் ${rs(d.total)} என்று உள்ளது.`],
 emp:['முடிவு','முடிவைப் பார்க்க, மேலே பில் விவரங்களை நிரப்பவும்.'],keep:'இதைச் சேர்க்கவும்',less:'குறைவு',extra:'கூடுதல்',v:n=>n?`${n} சந்தேகங்கள் உள்ளன`:'பிழை எதுவும் இல்லை',ov:'கூடுதலாக வசூலித்திருக்கலாம்',un:'குறைவாக வசூலித்திருக்கலாம்',p:'பில் தொகை',f:'சரியான தொகை (மதிப்பீடு)',none:['பில் சரியாக உள்ளது','எல்லாச் சோதனைகளிலும் பில் சரியாக உள்ளது.'],
 letter:(b,r,l)=>`பொருள்: பில்${b.no?' எண் '+b.no:''} தொகையைச் சரிபார்க்க வேண்டுகோள்\n\nமேலாளர் அவர்களுக்கு,\n\nவணக்கம். ${b.shop||'உங்கள் உணவகம்'}${b.date?', தேதி '+b.date:''}: என் பில்லைச் சரிபார்த்தபோது சில தொகைகள் சரியாக இல்லை என்று தோன்றியது.\n\n${l}\n\nபில் தொகை: ${rs(r.total)}\nசரியான தொகை (மதிப்பீடு): ${rs(r.fair)}\nவேறுபாடு: ${rs(Math.abs(r.over))}\n\nதயவுசெய்து இதைச் சரிபார்த்து, ${r.over>0?'கூடுதலாக வசூலித்த தொகையைத் திருப்பித் தரவும்':'திருத்திய பில்லை அனுப்பவும்'}. பில்லின் புகைப்படத்தை அனுப்பத் தயாராக இருக்கிறேன்.\n\nநன்றி,\n`,
 no:'எந்தப் பிரச்சினையும் தேர்வு செய்யப்படவில்லை.'}};

export function makeLetter(bill, res, lang) {
  const t = TEXT[lang];
  if (!res.live.length) return t.no;
  const lines = res.live.map((x, i) => { const [h, p] = t[x.type](x.d); return `${i + 1}. ${h}. ${p}`; });
  return t.letter(bill, res, lines.join('\n'));
}
