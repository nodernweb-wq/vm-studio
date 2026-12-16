'use client';
import {useState,useEffect} from 'react';import Icon from './ui/Icon';
export default function MobileMenu({links,label}){const [o,setO]=useState(false);
useEffect(()=>{if(!o)return;const k=e=>e.key==='Escape'&&setO(false);addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[o]);
return(<div className="lg:hidden"><button type="button" aria-expanded={o} aria-controls="mnav" aria-label={label} onClick={()=>setO(!o)} className="grid h-10 w-10 place-items-center border border-gold/40 text-gold transition active:scale-95"><Icon n={o?'close':'menu'}/></button>
<nav id="mnav" aria-label={label} inert={!o} className={`absolute inset-x-0 top-full border-b border-line bg-ink p-3 transition duration-300 ease-out ${o?'translate-y-0 opacity-100':'pointer-events-none -translate-y-3 opacity-0'}`}><ul className="mx-auto max-w-md">{links.map(([t,h])=><li key={h}><a href={h} onClick={()=>setO(false)} className="block px-4 py-3.5 text-[.8125rem] font-semibold uppercase tracking-[.2em] transition hover:text-gold">{t}</a></li>)}</ul></nav></div>)}
