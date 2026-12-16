'use client';
import ImageField from './ImageField';import {TUPLES,TUPLE_LABELS,ENUMS,ENUM_LABELS,IMAGE_KEYS,HIDDEN,LONG,LABELS} from '@/lib/schema';
// Generic editor: renders ANY section from its default shape (objects, lists, tuples, images, enums). No per-section code needed.
const inp='w-full border border-line bg-panel px-3 py-2.5 text-base text-white outline-none transition placeholder:text-white/30 focus:border-gold';
const blank=t=>Array.isArray(t)?t.map(blank):t&&typeof t==='object'?Object.fromEntries(Object.entries(t).map(([k,x])=>[k,blank(x)])):typeof t==='number'?1:'';
const mv=(a,i,d)=>{const b=[...a];[b[i],b[i+d]]=[b[i+d],b[i]];return b};
const titleOf=o=>typeof o==='string'?o:Array.isArray(o)?titleOf(o[0]):o&&typeof o==='object'?titleOf(o.title??o.name??o.n??Object.values(o).find(x=>typeof x==='string')):'';
const Mini=({children,...p})=><button type="button" {...p} className="border border-line px-2.5 py-1.5 text-xs text-white/80 transition hover:border-gold hover:text-gold disabled:opacity-30">{children}</button>;
function Text({v,k,on}){const long=LONG.has(k)||v.length>70||v.includes('\n');return long?<textarea value={v} rows={Math.min(8,Math.ceil(v.length/60)+1)} onChange={e=>on(e.target.value)} className={inp}/>:<input value={v} onChange={e=>on(e.target.value)} className={inp}/>}
function Ctl({i,n,on,v}){return(<span className="flex shrink-0 gap-1"><Mini disabled={i===0} onClick={()=>on(mv(v,i,-1))} aria-label="تحريك لأعلى">↑</Mini><Mini disabled={i===n-1} onClick={()=>on(mv(v,i,1))} aria-label="تحريك لأسفل">↓</Mini><Mini disabled={n<=1} onClick={()=>confirm('حذف هذا العنصر؟')&&on(v.filter((_,j)=>j!==i))} aria-label="حذف">✕</Mini></span>)}
export function Node({k,v,sp,on,ctx,label,bare}){if(HIDDEN.has(sp))return null;const L=label??LABELS[k]??k;
if(Array.isArray(v)){
 if(TUPLES.has(sp)){const tl=TUPLE_LABELS[sp]||[];return<div className="grid gap-3 sm:grid-cols-2">{v.map((x,i)=><Node key={i} k={String(i)} label={tl[i]||`#${i+1}`} v={x} sp={`${sp}.${i}`} on={n=>on(v.map((y,j)=>j===i?n:y))} ctx={ctx}/>)}</div>}
 const strs=v.every(x=>typeof x==='string');
 return(<fieldset className="grid gap-3 border border-line p-4"><legend className="px-2 text-sm font-semibold text-gold">{L}</legend>
 {v.map((x,i)=>strs?<div key={i} className="flex items-start gap-2"><div className="flex-1"><Text v={x} k={k} on={n=>on(v.map((y,j)=>j===i?n:y))}/></div><Ctl i={i} n={v.length} v={v} on={on}/></div>
 :<div key={i} className="border border-line bg-white/[.02] p-3"><div className="mb-3 flex items-center justify-between gap-2"><b className="truncate text-xs text-gold2">#{i+1} {titleOf(x)}</b><Ctl i={i} n={v.length} v={v} on={on}/></div><Node bare k={String(i)} v={x} sp={`${sp}[]`} on={n=>on(v.map((y,j)=>j===i?n:y))} ctx={ctx}/></div>)}
 <div><Mini onClick={()=>on([...v,blank(v[0])])}>+ إضافة</Mini></div></fieldset>)}
if(v&&typeof v==='object'){const kids=Object.entries(v).map(([kk,x])=><Node key={kk} k={kk} v={x} sp={sp?`${sp}.${kk}`:kk} on={n=>on({...v,[kk]:n})} ctx={ctx}/>);
 return bare?<div className="grid gap-4">{kids}</div>:<fieldset className="grid gap-4 border border-line p-4"><legend className="px-2 text-sm font-semibold text-gold">{L}</legend>{kids}</fieldset>}
if(typeof v==='number')return<label className="grid gap-1.5"><span className="text-xs text-mute">{L}</span><input type="number" min="1" max="100" value={v} onChange={e=>on(Number(e.target.value)||1)} className={inp}/></label>;
if(IMAGE_KEYS.has(k))return<ImageField label={L} value={v} onChange={on} ctx={ctx}/>;
return(<label className="grid gap-1.5"><span className="text-xs text-mute">{L}</span>{ENUMS[k]?<select value={v} onChange={e=>on(e.target.value)} className={inp}>{ENUMS[k].map(o=><option key={o} value={o}>{ENUM_LABELS[o]||o}</option>)}</select>:<Text v={v} k={k} on={on}/>}</label>)}
