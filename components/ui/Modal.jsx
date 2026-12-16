'use client';
import {useEffect,useRef} from 'react';
// Generic modal (native <dialog>): Esc / backdrop click / ✕ close it. Children render only while open (nothing heavy mounted).
export default function Modal({open,onClose,title,closeLabel,children}){const r=useRef(null);
useEffect(()=>{const d=r.current;if(!d)return;if(open&&!d.open)d.showModal();if(!open&&d.open)d.close();document.documentElement.style.overflow=open?'hidden':'';return()=>{document.documentElement.style.overflow=''}},[open]);
return(<dialog ref={r} onClose={onClose} onClick={e=>e.target===r.current&&onClose()} aria-label={title} className="modal m-0 h-svh max-h-none w-full max-w-none flex-col overflow-hidden bg-ink p-0 text-white open:flex md:m-auto md:h-auto md:max-h-[92svh] md:w-[min(96vw,1100px)] md:border md:border-gold/40">
<div className="flex shrink-0 items-center justify-between gap-4 border-b border-line px-5 py-4"><h3 className="font-serif text-[1.35rem] font-medium leading-tight">{title}</h3><button type="button" onClick={onClose} aria-label={closeLabel} className="grid h-10 w-10 shrink-0 place-items-center border border-gold/50 text-gold transition hover:bg-gold hover:text-ink">✕</button></div>
<div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 md:p-6">{open&&children}</div></dialog>)}
