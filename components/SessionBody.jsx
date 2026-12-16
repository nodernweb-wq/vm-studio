'use client';
import {useState,useEffect,useCallback} from 'react';import Img from './ui/Img';import Icon from './ui/Icon';import VideoCard from './ui/VideoCard';
// Inside the session modal: photo sessions → thumbnail grid + full viewer (arrows / keyboard); video sessions → reels grid.
export default function SessionBody({s,w,ui}){const [i,setI]=useState(null),photos=s.items.filter(x=>!x.src),videos=s.items.filter(x=>x.src),n=photos.length,go=useCallback(d=>setI(x=>x===null?x:(x+d+n)%n),[n]);
useEffect(()=>{if(i===null)return;const k=e=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[i,go]);
if(!s.items.length)return <p className="py-10 text-center text-mute">{ui.empty}</p>;
const head=(k,c,cls='')=><p className={`mb-4 text-[.75rem] font-semibold tracking-[.2em] text-gold ${cls}`}>{c} {w.units[k].toUpperCase()}</p>;
if(i!==null){const p=photos[i];return(<div><button type="button" onClick={()=>setI(null)} className="mb-3 inline-flex items-center gap-2 text-[.75rem] font-semibold tracking-[.16em] text-gold transition hover:text-gold2"><Icon n="back" className="h-4 w-4"/>{ui.back}</button>
<div className="relative mx-auto h-[min(68svh,46rem)] w-full bg-black"><Img key={p.img} src={p.img} alt={p.title} fill sizes="(min-width:1024px) 1000px,100vw" className="object-contain"/>
<button type="button" onClick={()=>go(-1)} aria-label={ui.prev} className="absolute start-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-gold/50 bg-black/60 text-gold backdrop-blur transition hover:bg-gold hover:text-ink"><Icon n="left"/></button>
<button type="button" onClick={()=>go(1)} aria-label={ui.next} className="absolute end-2 top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center border border-gold/50 bg-black/60 text-gold backdrop-blur transition hover:bg-gold hover:text-ink"><Icon n="right"/></button></div>
<p className="mt-3 text-center text-[.75rem] tracking-widest text-mute" dir="ltr">{i+1} / {n}</p></div>)}
return(<div>{n>0&&<>{head('photo',n)}<ul className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">{photos.map((p,k)=><li key={p.img}><button type="button" onClick={()=>setI(k)} aria-label={p.title} className="group relative block aspect-[3/4] w-full overflow-hidden border border-line bg-panel"><Img src={p.thumb||p.img} alt={p.title} fill loading="lazy" sizes="(min-width:768px) 25vw,50vw" className="object-cover transition duration-700 group-hover:scale-105"/></button></li>)}</ul></>}
{videos.length>0&&<>{head('video',videos.length,n?'mt-8':'')}<div className="grid grid-cols-2 gap-3 md:grid-cols-4">{videos.map(v=><VideoCard key={v.src} v={v} ui={ui} sizes="(min-width:768px) 25vw,50vw"/>)}</div></>}</div>)}
