import Icon from './ui/Icon';import ContactForm from './ContactForm';
export default function Contact({c}){const k=c.contact,s=c.site;
const rows=[['phone',s.phone,`tel:+${s.whatsapp}`],['pin',s.location,''],['instagram',`${s.instagram.handle}`,s.instagram.url],['facebook',s.facebook.label,s.facebook.url]];
return(<section id={k.id} aria-labelledby="contact-h" className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:py-24 lg:grid-cols-2 lg:gap-16 lg:px-8"><div className="reveal"><p className="label mb-3">{k.label}</p><h2 id="contact-h" className="title">{k.title}</h2><p className="mt-4 max-w-md text-[.9375rem] leading-7 text-mute">{k.text}</p>
<ul className="mt-7 grid gap-3.5">{rows.map(([i,t,h])=><li key={i}>{h?<a href={h} {...(h.startsWith('http')?{target:'_blank',rel:'noopener noreferrer me'}:{})} className="inline-flex items-center gap-3 text-[.9375rem] transition hover:text-gold"><Icon n={i} className="h-[1.15rem] w-[1.15rem] text-gold"/>{t}</a>:<span className="inline-flex items-center gap-3 text-[.9375rem]"><Icon n={i} className="h-[1.15rem] w-[1.15rem] text-gold"/>{t}</span>}</li>)}</ul>
<a href={`https://wa.me/${s.whatsapp}?text=${encodeURIComponent(k.waMsg)}`} target="_blank" rel="noopener" className="btn btn-gold mt-8"><Icon n="whatsapp" className="h-4 w-4"/>{k.waBtn}</a></div>
<div className="reveal"><ContactForm form={k.form} wa={s.whatsapp}/></div></section>)}
