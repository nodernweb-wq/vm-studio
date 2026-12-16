'use client';
// No backend: the inquiry is composed and opened in WhatsApp. Inputs use 1rem text so iOS never zooms in on focus.
const f='w-full border border-line bg-panel px-4 py-3.5 text-base text-white outline-none transition placeholder:text-white/30 focus:border-gold';
const L='mb-2 block text-[.6875rem] font-semibold tracking-[.2em] text-mute';
export default function ContactForm({form:F,wa}){
function go(e){e.preventDefault();const d=new FormData(e.currentTarget);const t=[F.intro,'',`${F.name[0]}: ${d.get('name')}`,`${F.brand[0]}: ${d.get('brand')}`,`${F.phone[0]}: ${d.get('phone')}`,`${F.service[0]}: ${d.get('service')}`,'',d.get('message')].join('\n');window.open(`https://wa.me/${wa}?text=${encodeURIComponent(t)}`,'_blank','noopener')}
return(<form onSubmit={go} className="grid gap-5 border border-gold/25 bg-panel p-5 md:p-8"><label><span className={L}>{F.name[0]}</span><input name="name" required autoComplete="name" placeholder={F.name[1]} className={f}/></label>
<label><span className={L}>{F.brand[0]}</span><input name="brand" autoComplete="organization" placeholder={F.brand[1]} className={f}/></label>
<label><span className={L}>{F.phone[0]}</span><input name="phone" type="tel" inputMode="tel" required autoComplete="tel" dir="ltr" placeholder={F.phone[1]} className={f}/></label>
<label><span className={L}>{F.service[0]}</span><select name="service" className={f}>{F.service[1].map(o=><option key={o}>{o}</option>)}</select></label>
<label><span className={L}>{F.message[0]}</span><textarea name="message" rows={4} placeholder={F.message[1]} className={f}/></label>
<div><button className="btn btn-gold w-full sm:w-auto">{F.submit}</button><p className="mt-3 text-[.75rem] text-mute">{F.hint}</p></div></form>)}
