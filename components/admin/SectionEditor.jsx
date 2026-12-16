'use client';
import {useState,useRef,useEffect} from 'react';import {Node} from './Fields';import SaveBar from './SaveBar';
// One dashboard page = one section. Edits stay local until "حفظ"; replaced files are deleted from R2 only after a successful save.
export default function SectionEditor({s,initial,def,r2Base}){const [d,setD]=useState(initial),[saved,setSaved]=useState(initial),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
const trash=useRef(new Set()),fresh=useRef(new Set()),isR2=u=>!!r2Base&&typeof u==='string'&&u.startsWith(r2Base),ctx={trash,fresh,isR2,def},dirty=JSON.stringify(d)!==JSON.stringify(saved);
const refs=o=>new Set(JSON.stringify(o).match(/https:\/\/[^"]+/g)||[]);
useEffect(()=>{const f=e=>{if(dirty){e.preventDefault();e.returnValue=''}};addEventListener('beforeunload',f);return()=>removeEventListener('beforeunload',f)},[dirty]);
async function save(){setBusy(true);setMsg('');const r=await fetch('/api/content',{method:'POST',body:JSON.stringify({sections:d})});if(r.status===401)return location.reload();
if(!r.ok){const j=await r.json().catch(()=>({}));setBusy(false);return setMsg(String(j.error||'').startsWith('invalid')?'بيانات غير صالحة — راجع الروابط والأرقام (واتساب أرقام فقط)':'تعذّر الحفظ ('+r.status+')')}
const keep=refs(d),dead=[...trash.current].filter(u=>!keep.has(u));trash.current.clear();fresh.current.clear();if(dead.length)fetch('/api/r2/delete',{method:'POST',body:JSON.stringify({urls:dead})}).catch(()=>{});
setSaved(d);setBusy(false);setMsg('تم الحفظ ✓ — الموقع اتحدّث');setTimeout(()=>setMsg(''),4000)}
function reset(){const keep=refs(saved),fr=[...fresh.current].filter(u=>!keep.has(u));if(fr.length)fetch('/api/r2/delete',{method:'POST',body:JSON.stringify({urls:fr})}).catch(()=>{});fresh.current.clear();trash.current.clear();setD(saved)}
return(<div className="mx-auto max-w-4xl"><h1 className="font-serif text-3xl text-gold md:text-4xl">{s.title}</h1><p className="mt-2 text-sm text-mute">{s.desc}</p>
<div className="mt-8 grid gap-6">{s.keys.map(k=><Node key={k} k={k} v={d[k]} sp={k} on={n=>setD(x=>({...x,[k]:n}))} ctx={ctx} bare={s.keys.length===1}/>)}</div>
<SaveBar dirty={dirty} busy={busy} msg={msg} onSave={save} onReset={reset}/></div>)}
