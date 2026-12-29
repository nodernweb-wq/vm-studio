'use client';
import {useState,useEffect} from 'react';import Img from './ui/Img';import Icon from './ui/Icon';import Modal from './ui/Modal';
// Flat gallery: the order here is the order set in the dashboard. Videos only load when opened.
export default function Work({c}){const w=c.work,ui=c.ui,[f,setF]=useState(''),[n,setN]=useState(w.pageSize),[o,setO]=useState(null);
useEffect(()=>{const pick=e=>{setF(e.detail);setN(w.pageSize)};addEventListener('vm:cat',pick);return()=>removeEventListener('vm:cat',pick)},[w.pageSize]);
const cats=(w.categories||[]).filter(k=>w.items.some(i=>i.cat===k.id));
const tabs=[['',w.filters.all],['photo',w.filters.photo],['video',w.filters.video],...cats.map(k=>[k.id,k.name])];
const list=w.items.filter(i=>!f||(f==='photo'?!i.src:f==='video'?!!i.src:i.cat===f)),shown=list.slice(0,n),len=list.length;
const go=d=>setO(x=>x===null?x:(x+d+len)%len),cur=o===null?null:list[o];
useEffect(()=>{if(o===null)return;const k=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[o,len]);
const arrow='absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-gold/50 bg-black/60 text-gold backdrop-blur transition hover:bg-gold hover:text-ink';
return(<section id="work" aria-labelledby="work-h" className="mx-auto max-w-6xl px-5 py-14 md:py-24 lg:px-8">
<div className="reveal flex flex-wrap items-end justify-between gap-x-4 gap-y-5 border-b border-line pb-4"><div><p className="label mb-3">{w.label}</p><h2 id="work-h" className="title">{w.title}</h2></div>
<div role="group" aria-label={w.title} className="flex max-w-full gap-5 overflow-x-auto text-[.6875rem] font-semibold uppercase tracking-[.2em] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">{tabs.map(([k,name])=><button key={k||'all'} type="button" dir="auto" aria-pressed={f===k} onClick={()=>{setF(k);setN(w.pageSize)}} className={`shrink-0 whitespace-nowrap border-b pb-1 transition ${f===k?'border-gold text-gold':'border-transparent text-mute hover:text-white'}`}>{name}</button>)}</div></div>
{len?<ul key={f} className="tab-in grid grid-cols-2 gap-3 pt-8 md:grid-cols-3 md:gap-5">{shown.map((it,k)=>{const cover=it.src?it.poster:it.thumb||it.img;return<li key={it.img||it.src} className="reveal"><button type="button" onClick={()=>setO(k)} aria-haspopup="dialog" aria-label={it.title||w.title} className="group relative block aspect-[3/4] w-full overflow-hidden border border-gold/40 bg-panel transition duration-500 hover:border-gold">
{cover&&<Img src={cover} alt={it.title||w.title} fill loading="lazy" sizes="(min-width:768px) 33vw,50vw" className="object-cover transition duration-1000 group-hover:scale-105"/>}
{it.src&&<span className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full border border-gold/80 bg-black/50 text-gold backdrop-blur"><Icon n="play" className="ms-0.5 h-5 w-5"/></span></span>}</button></li>})}</ul>:<p className="py-10 text-center text-mute">{ui.empty}</p>}
{len>n&&<div className="mt-12 flex justify-center"><button type="button" onClick={()=>setN(len)} className="btn btn-line">{w.more}</button></div>}
<Modal open={!!cur} onClose={()=>setO(null)} title={w.title} closeLabel={ui.close}>{cur&&<div>
<div className="relative mx-auto h-[min(68svh,46rem)] w-full bg-black">{cur.src?<video key={cur.src} src={cur.src} poster={cur.poster||undefined} autoPlay controls playsInline controlsList="nodownload" onContextMenu={e=>e.preventDefault()} className="h-full w-full object-contain"/>:<Img key={cur.img} src={cur.img} alt={cur.title||w.title} fill sizes="(min-width:1024px) 1000px,100vw" className="object-contain"/>}
{len>1&&<><button type="button" onClick={()=>go(-1)} aria-label={ui.prev} className={`${arrow} start-2`}><Icon n="left"/></button><button type="button" onClick={()=>go(1)} aria-label={ui.next} className={`${arrow} end-2`}><Icon n="right"/></button></>}</div>
<p className="mt-3 text-center text-[.75rem] tracking-widest text-mute" dir="ltr">{o+1} / {len}</p></div>}</Modal></section>)}
