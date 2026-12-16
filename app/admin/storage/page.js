'use client';
import {useState,useEffect,useCallback} from 'react';import Link from 'next/link';
const FREE=10e9,fmt=b=>b>=1e9?(b/1e9).toFixed(2)+' GB':b>=1e6?(b/1e6).toFixed(1)+' MB':Math.ceil(b/1e3)+' KB';
const isVid=k=>/\.(mp4|webm)$/i.test(k),sum=l=>l.reduce((a,f)=>a+f.size,0);
const btn='border border-gold/50 px-4 py-2.5 text-sm text-gold transition hover:bg-gold hover:text-ink disabled:pointer-events-none disabled:opacity-30';
export default function StoragePage(){const [files,setFiles]=useState(null),[sel,setSel]=useState(new Set),[busy,setBusy]=useState(true),[msg,setMsg]=useState(''),[n,setN]=useState(48);
const run=useCallback(async body=>{setBusy(true);setMsg('');try{const r=await fetch('/api/r2/usage',{method:'POST',body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(r.status===401?'انتهت الجلسة، أعد تسجيل الدخول':`تعذّر تنفيذ العملية (${j.error||r.status})`);
 setFiles(j.files);setSel(new Set);if(body.delete)setMsg(`اتمسح ${j.deleted} ملف ✓`)}catch(e){setMsg(e.message)}setBusy(false)},[]);
useEffect(()=>{run({})},[run]);
const all=files||[],orph=all.filter(f=>!f.used&&!f.fresh),total=sum(all);
const del=l=>l.length&&confirm(`حذف ${l.length} ملف (${fmt(sum(l))}) نهائيًا من Cloudflare؟ مينفعش ترجعهم.`)&&run({delete:l.map(f=>f.key)});
const flip=k=>setSel(s=>{const x=new Set(s);x.delete(k)||x.add(k);return x});
const cards=[['إجمالي المساحة',total,all.length],['الصور',sum(all.filter(f=>!isVid(f.key))),all.filter(f=>!isVid(f.key)).length],['الفيديوهات',sum(all.filter(f=>isVid(f.key))),all.filter(f=>isVid(f.key)).length],['غير مستخدم',sum(orph),orph.length]];
return(<div dir="rtl" className="mx-auto max-w-5xl px-4 py-8">
<Link href="/admin" className="text-sm text-mute hover:text-gold">→ رجوع للوحة التحكم</Link>
<div className="mt-3 flex flex-wrap items-center justify-between gap-3"><h1 className="font-serif text-3xl text-gold md:text-4xl">المساحة والاستهلاك</h1><button className={btn} disabled={busy} onClick={()=>run({})}>{busy?'جاري الفحص…':'تحديث'}</button></div>
{msg&&<p role="status" className="mt-4 text-sm text-gold2">{msg}</p>}
{files&&<><ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">{cards.map(([t,b,c])=><li key={t} className="border border-gold/25 bg-panel p-4"><p className="text-xs text-mute">{t}</p><p className="mt-2 text-xl font-semibold" dir="ltr" style={{textAlign:'right'}}>{fmt(b)}</p><p className="mt-1 text-xs text-mute">{c} ملف</p></li>)}</ul>
<div className="mt-4 border border-gold/25 bg-panel p-4"><div className="flex justify-between text-xs text-mute"><span>استهلاك الموقع ده بس، من الـ 10GB المجانية في R2</span><span dir="ltr">{(total/FREE*100).toFixed(1)}%</span></div><div className="mt-2 h-2 overflow-hidden bg-line"><div className={`h-full ${total/FREE>.85?'bg-red-500':'bg-gold'}`} style={{width:Math.min(100,total/FREE*100)+'%'}}/></div></div>
<div className="mt-10 flex flex-wrap items-center justify-between gap-3"><h2 className="font-serif text-2xl">ملفات غير مستخدمة ({orph.length})</h2>
<div className="flex flex-wrap gap-2"><button className={btn} disabled={busy||!sel.size} onClick={()=>del(orph.filter(f=>sel.has(f.key)))}>حذف المحدد ({sel.size})</button><button className={btn} disabled={busy||!orph.length} onClick={()=>del(orph)}>حذف الكل</button></div></div>
<p className="mt-2 text-xs text-mute">الملفات المرفوعة في آخر ساعة مش بتظهر هنا، لأنها ممكن تكون لسه متحفظتش. احفظ أي تعديلات مفتوحة قبل ما تمسح.</p>
{orph.length?<ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">{orph.slice(0,n).map(f=><li key={f.key} className={`border bg-panel p-2 ${sel.has(f.key)?'border-gold':'border-line'}`}>
{!f.url?<div className="aspect-square bg-black"/>:isVid(f.key)?<video src={f.url} controls preload="none" className="aspect-square w-full bg-black object-contain"/>:<img src={f.url} alt="" loading="lazy" className="aspect-square w-full bg-black object-contain"/>}
<label className="mt-2 flex cursor-pointer items-center gap-2 text-xs"><input type="checkbox" className="accent-[#d4a84b]" checked={sel.has(f.key)} onChange={()=>flip(f.key)}/><span className="min-w-0 flex-1 truncate" dir="ltr" title={f.key}>{f.key.split('/').pop()}</span><span className="text-mute" dir="ltr">{fmt(f.size)}</span></label></li>)}</ul>:<p className="mt-8 text-center text-sm text-mute">مفيش ملفات غير مستخدمة 🎉</p>}
{orph.length>n&&<div className="mt-6 text-center"><button className={btn} onClick={()=>setN(n+48)}>عرض المزيد</button></div>}</>}
</div>)}
