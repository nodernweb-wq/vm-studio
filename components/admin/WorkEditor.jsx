'use client';
import {useState,useRef,useEffect} from 'react';import {Node} from './Fields';import SaveBar from './SaveBar';import {uploadPhoto,uploadVideo,uploadImage,errMsg,MAX_VIDEO,MAX_VIDEO_MB} from '@/lib/upload';
const cov=it=>it.thumb||it.img||it.poster||'';const files=it=>[it.img,it.thumb,it.src,it.poster].filter(Boolean);
const isVid=f=>/^video\//.test(f.type)||/\.(mp4|webm)$/i.test(f.name);
const mv=(a,i,d)=>{const b=[...a];[b[i],b[i+d]]=[b[i+d],b[i]];return b};
const inp='w-full border border-line bg-panel px-3 py-2.5 text-base text-white outline-none focus:border-gold';
const Mini=({children,...p})=><button type="button" {...p} className="border border-line bg-ink/80 px-2 py-1 text-xs text-white/85 transition hover:border-gold hover:text-gold disabled:opacity-30">{children}</button>;
function Panel({s,i,n,A}){const [q,setQ]=useState([]),[ce,setCe]=useState(''),upd=(id,p)=>setQ(x=>x.map(y=>y.id===id?{...y,p}:y));
async function add(list){for(const f of [...list]){const id=Math.random().toString(36).slice(2),isV=isVid(f);
 if(isV?f.size>MAX_VIDEO:!/^image\//.test(f.type)){setQ(x=>[...x,{id,name:f.name,err:isV?`أكبر من ${MAX_VIDEO_MB}MB`:'ليست صورة'}]);continue}
 setQ(x=>[...x,{id,name:f.name,p:0}]);
 try{const r=isV?await uploadVideo(f,p=>upd(id,p)):await uploadPhoto(f,p=>upd(id,p));A.addItem(i,r);setQ(x=>x.filter(y=>y.id!==id))}catch(e){setQ(x=>x.map(y=>y.id===id?{...y,err:errMsg(e)}:y))}}}
async function pickCover(f){if(!f)return;setCe('');try{A.setCover(i,await A.up(()=>uploadImage(f,1200)))}catch(e){setCe(errMsg(e))}}
async function pickPoster(k,f){if(!f)return;try{A.setPoster(i,k,await A.up(()=>uploadImage(f,900)))}catch(e){setCe(errMsg(e))}}
return(<div className="grid gap-6 border-t border-line p-4 md:p-5">
<div className="flex flex-wrap items-center gap-4"><div className="h-24 w-[4.5rem] shrink-0 border border-gold/40 bg-black">{s.cover?<img src={s.cover} alt="" className="h-full w-full object-cover"/>:<span className="grid h-full place-items-center text-[.6875rem] text-mute">بدون كفر</span>}</div>
<div className="grid gap-2 text-sm"><b>الكفر (Cover) — الصورة اللي بتظهر على كارت الجلسة</b><p className="text-xs text-mute">اختر ★ على أي صورة أو فيديو من الأسفل، أو ارفع كفر مخصص:</p>
<label className="w-fit cursor-pointer border border-gold/50 px-3 py-2 text-xs text-gold transition hover:bg-gold hover:text-ink"><input type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files[0];e.target.value='';pickCover(f)}}/>رفع كفر مخصص</label>{ce&&<span className="text-xs text-red-400">{ce}</span>}</div></div>
<div onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();add(e.dataTransfer.files)}} className="grid gap-3 border border-dashed border-gold/40 p-5 text-center"><p className="text-sm">{`اسحب صور وفيديوهات هنا أو اخترهم مع بعض — الصور بجودتها الأصلية لحد 30MB، والفيديو MP4 / WebM لحد ${MAX_VIDEO_MB}MB`}</p>
<label className="mx-auto cursor-pointer bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-gold2"><input type="file" hidden multiple accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" onChange={e=>{const l=[...e.target.files];e.target.value='';add(l)}}/>+ إضافة صور / فيديوهات</label>
{q.length>0&&<ul className="grid gap-2 text-start text-xs">{q.map(x=><li key={x.id} className="border border-line p-2"><div className="flex justify-between gap-2"><span className="truncate">{x.name}</span><span className={x.err?'text-red-400':'text-gold2'}>{x.err||`${Math.round((x.p||0)*100)}%`}</span></div>{!x.err&&<div className="mt-1.5 h-1 bg-line"><div className="h-full bg-gold transition-[width]" style={{width:`${(x.p||0)*100}%`}}/></div>}{x.err&&<button type="button" onClick={()=>setQ(l=>l.filter(y=>y.id!==x.id))} className="mt-1 text-mute underline">إخفاء</button>}</li>)}</ul>}</div>
{s.items.length?<ul className="grid grid-cols-2 gap-3 md:grid-cols-4">{s.items.map((it,k)=><li key={(it.img||it.src)+k} className="grid content-start gap-1.5">
<div className="relative">{it.src?<video src={it.src} poster={it.poster||undefined} preload="none" controls className="aspect-[9/16] w-full bg-black object-cover"/>:<img src={it.thumb||it.img} alt="" loading="lazy" className="aspect-[3/4] w-full border border-line bg-black object-cover"/>}{s.cover===cov(it)&&<span className="absolute start-1 top-1 bg-gold px-1.5 py-0.5 text-[.625rem] font-semibold text-ink">كفر</span>}</div>
<div className="flex flex-wrap gap-1"><Mini onClick={()=>A.setCover(i,cov(it))} aria-label="اجعلها كفر الجلسة" title="كفر الجلسة">★</Mini><Mini disabled={k===0} onClick={()=>A.moveItem(i,k,-1)}>→</Mini><Mini disabled={k===s.items.length-1} onClick={()=>A.moveItem(i,k,1)}>←</Mini>
{it.src&&<label className="cursor-pointer border border-line bg-ink/80 px-2 py-1 text-xs text-white/85 transition hover:border-gold hover:text-gold" title="استبدال صورة الغلاف"><input type="file" hidden accept="image/jpeg,image/png,image/webp" onChange={e=>{const f=e.target.files[0];e.target.value='';pickPoster(k,f)}}/>غلاف</label>}
<Mini onClick={()=>confirm('حذف هذا الملف نهائيًا؟')&&A.delItem(i,k)}>✕</Mini></div></li>)}</ul>:<p className="text-center text-sm text-mute">لا توجد ملفات بعد في هذه الجلسة.</p>}</div>)}
export default function WorkEditor({initial,def,r2Base}){const [w,setW]=useState(initial),[saved,setSaved]=useState(initial),[open,setOpen]=useState(null),[msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
const trash=useRef(new Set()),fresh=useRef(new Set()),isR2=u=>typeof u==='string'&&!!r2Base&&u.startsWith(r2Base),dirty=JSON.stringify(w)!==JSON.stringify(saved);
const refs=o=>new Set(JSON.stringify(o).match(/https:\/\/[^"]+/g)||[]),dead=u=>u.forEach(x=>isR2(x)&&trash.current.add(x)),mark=u=>u.forEach(x=>isR2(x)&&fresh.current.add(x));
const setS=(i,f)=>setW(x=>({...x,sessions:x.sessions.map((s,j)=>j===i?f(s):s)}));
const A={up:async fn=>{const u=await fn();mark([u]);return u},
addItem:(i,it)=>{mark(files(it));setS(i,s=>{const items=[...s.items,{...it,title:`${s.title} — ${it.src?'reel':'photo'} ${s.items.length+1}`}];return{...s,items,count:items.length,cover:s.cover||cov(items[0])}})},
delItem:(i,k)=>{const it=w.sessions[i].items[k];dead(files(it));setS(i,s=>{const items=s.items.filter((_,j)=>j!==k),gone=files(it).includes(s.cover);return{...s,items,count:items.length,cover:gone||!s.cover?cov(items[0]||{}):s.cover}})},
moveItem:(i,k,d)=>setS(i,s=>({...s,items:mv(s.items,k,d)})),
setCover:(i,url)=>{const s=w.sessions[i];if(s.cover&&s.cover!==url&&!s.items.some(it=>files(it).includes(s.cover)))dead([s.cover]);setS(i,x=>({...x,cover:url}))},
setPoster:(i,k,url)=>{const s=w.sessions[i],old=s.items[k].poster;if(old)dead([old]);setS(i,x=>({...x,cover:x.cover===old?url:x.cover,items:x.items.map((it,j)=>j===k?{...it,poster:url}:it)}))}};
useEffect(()=>{const f=e=>{if(dirty){e.preventDefault();e.returnValue=''}};addEventListener('beforeunload',f);return()=>removeEventListener('beforeunload',f)},[dirty]);
const addSession=()=>{setW(x=>({...x,sessions:[...x.sessions,{id:'s'+Date.now().toString(36),title:'جلسة جديدة',type:'mixed',count:0,cover:'',items:[]}]}));setOpen(w.sessions.length)};
const delSession=i=>{if(!confirm('حذف الجلسة بكل ملفاتها نهائيًا؟'))return;dead(w.sessions[i].items.flatMap(files).concat(w.sessions[i].cover||[]));setW(x=>({...x,sessions:x.sessions.filter((_,j)=>j!==i)}));setOpen(null)};
async function save(){setBusy(true);setMsg('');const r=await fetch('/api/content',{method:'POST',body:JSON.stringify({sections:{work:w}})});if(r.status===401)return location.reload();
if(!r.ok){setBusy(false);return setMsg('تعذّر الحفظ ('+r.status+')')}
const keep=refs(w),d=[...trash.current].filter(u=>!keep.has(u));trash.current.clear();fresh.current.clear();if(d.length)fetch('/api/r2/delete',{method:'POST',body:JSON.stringify({urls:d})}).catch(()=>{});
setSaved(w);setBusy(false);setMsg('تم الحفظ ✓ — الموقع اتحدّث');setTimeout(()=>setMsg(''),4000)}
function reset(){const keep=refs(saved),fr=[...fresh.current].filter(u=>!keep.has(u));if(fr.length)fetch('/api/r2/delete',{method:'POST',body:JSON.stringify({urls:fr})}).catch(()=>{});fresh.current.clear();trash.current.clear();setW(saved);setOpen(null)}
const {sessions,...rest}=w,ctx={trash,fresh,isR2,def};
return(<div className="mx-auto max-w-5xl"><h1 className="font-serif text-3xl text-gold md:text-4xl">الأعمال (الجلسات)</h1><p className="mt-2 text-sm text-mute">كل جلسة = فولدر على الموقع. أضف أي عدد من الصور أو الفيديوهات، واختر الكفر. الفيديو لا يتحمّل عند الزائر إلا لما يضغط عليه.</p>
<div className="mt-8 grid gap-6"><Node bare k="work" v={rest} sp="work" on={n=>setW(x=>({...n,sessions:x.sessions}))} ctx={ctx}/>
<section aria-label="الجلسات" className="grid gap-3"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-serif text-2xl">الجلسات ({sessions.length})</h2><button type="button" onClick={addSession} className="border border-gold/50 px-4 py-2.5 text-sm text-gold transition hover:bg-gold hover:text-ink">+ جلسة جديدة</button></div>
{sessions.map((s,i)=><article key={s.id} className="border border-gold/25 bg-panel"><div className="flex flex-wrap items-center gap-3 p-3">
<button type="button" onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i} className="flex min-w-0 flex-1 items-center gap-3 text-start"><span className="block h-16 w-12 shrink-0 border border-line bg-black">{s.cover&&<img src={s.cover} alt="" loading="lazy" className="h-full w-full object-cover"/>}</span><span className="min-w-0"><b className="block truncate">{s.title}</b><span className="text-xs text-mute">{s.items.filter(x=>!x.src).length} صورة · {s.items.filter(x=>x.src).length} فيديو</span></span></button>
<div className="flex gap-1"><Mini disabled={i===0} onClick={()=>setW(x=>({...x,sessions:mv(x.sessions,i,-1)}))}>↑</Mini><Mini disabled={i===sessions.length-1} onClick={()=>setW(x=>({...x,sessions:mv(x.sessions,i,1)}))}>↓</Mini><Mini onClick={()=>delSession(i)}>حذف</Mini></div></div>
{open===i&&<><div className="border-t border-line p-4"><label className="grid gap-1.5"><span className="text-xs text-mute">اسم الجلسة</span><input value={s.title} onChange={e=>setS(i,x=>({...x,title:e.target.value}))} className={inp}/></label></div><Panel s={s} i={i} n={sessions.length} A={A}/></>}</article>)}</section></div>
<SaveBar dirty={dirty} busy={busy} msg={msg} onSave={save} onReset={reset}/></div>)}
