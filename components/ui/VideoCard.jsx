'use client';
import {useState} from 'react';import Img from './Img';import Icon from './Icon';
// Click-to-play: nothing heavy loads until play is pressed (keeps LCP/INP clean). A failed video falls back to the poster.
export default function VideoCard({v,ui,sizes}){const [on,setOn]=useState(false),[busy,setBusy]=useState(false);
return(<figure><div className="group relative aspect-[9/16] overflow-hidden border border-line bg-panel">
{on?<video src={v.src} poster={v.poster} autoPlay controls controlsList="nodownload noremoteplayback" disablePictureInPicture disableRemotePlayback onContextMenu={e=>e.preventDefault()} playsInline preload="auto" onPlaying={()=>setBusy(false)} onWaiting={()=>setBusy(true)} onEnded={()=>setOn(false)} onError={()=>{setOn(false);setBusy(false)}} className="absolute inset-0 h-full w-full bg-black object-cover"/>:<>
<Img src={v.poster} alt={v.title} fill loading="lazy" sizes={sizes} className="object-cover transition duration-700 group-hover:scale-105"/>
<button type="button" onClick={()=>{setOn(true);setBusy(true)}} aria-label={`${ui.play}: ${v.title}`} className="absolute inset-0 grid place-items-center"><span className="grid h-12 w-12 place-items-center rounded-full border border-white/70 bg-black/40 backdrop-blur transition duration-300 group-hover:bg-gold group-hover:text-ink"><Icon n="play" className="ms-0.5 h-5 w-5"/></span></button></>}
{on&&busy&&<span aria-hidden className="pointer-events-none absolute inset-0 m-auto h-10 w-10 animate-spin rounded-full border-[3px] border-white/30 border-t-gold"/>}</div><figcaption className="sr-only">{v.title}</figcaption></figure>)}
