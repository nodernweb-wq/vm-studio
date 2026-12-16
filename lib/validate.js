import {TUPLES,LINK_PATHS,MEDIA_KEYS,LINK_KEYS,ENUMS} from '@/lib/schema';
const MEDIA=/^(\/(?![\/\\])|https:\/\/)/,LINK=/^(\/(?![\/\\])|#|https?:\/\/|mailto:|tel:)/;
const ok=(re,s)=>s===''||(s.length<2000&&re.test(s));
// Saved content must keep the default's exact shape; links/media can't be javascript: etc.; enums & numbers are whitelisted.
export function validate(def,v,path=''){
if(Array.isArray(def)){if(!Array.isArray(v)||v.length>200)return false;
 if(TUPLES.has(path))return v.length===def.length&&def.every((d,i)=>validate(d,v[i],`${path}.${i}`));
 return v.length>=1&&v.every(x=>validate(def[0],x,path+'[]'))}
if(def&&typeof def==='object'){if(!v||typeof v!=='object'||Array.isArray(v))return false;const a=Object.keys(def),b=Object.keys(v);return a.length===b.length&&a.every(k=>Object.hasOwn(v,k)&&validate(def[k],v[k],path?`${path}.${k}`:k))}
if(typeof def==='number')return typeof v==='number'&&Number.isFinite(v)&&v>=1&&v<=100;
if(typeof v!=='string'||v.length>6000)return false;
const key=path.split('.').pop().replace('[]','');
if(key==='whatsapp')return /^\d{8,15}$/.test(v);
if(ENUMS[key])return ENUMS[key].includes(v);
if(MEDIA_KEYS.has(key))return ok(MEDIA,v);
if(LINK_KEYS.has(key)||LINK_PATHS.has(path))return ok(LINK,v);
return true}
// Keep saved edits, add keys that exist in the default but not in the stored object.
export const fill=(d,v)=>d&&typeof d==='object'&&!Array.isArray(d)?Object.fromEntries(Object.keys(d).map(k=>[k,v&&typeof v==='object'&&k in v?fill(d[k],v[k]):d[k]])):v;
// ---- Work: sessions have a free-form media list, so they're normalised + validated separately
export function normalizeWork(w){if(!w||typeof w!=='object'||!Array.isArray(w.sessions))return null;const {sessions,categories,...rest}=w;
return{...rest,categories:(Array.isArray(categories)?categories:[]).map(c=>({id:String(c?.id??''),name:String(c?.name??'').trim()})).filter(c=>c.name),sessions:sessions.map(s=>{const items=(Array.isArray(s?.items)?s.items:[]).map(i=>i?.src?{src:String(i.src),poster:String(i?.poster??''),title:String(i?.title??'')}:{img:String(i?.img??''),thumb:String(i?.thumb??''),title:String(i?.title??'')}),nv=items.filter(i=>i.src).length;
return{id:String(s?.id??''),title:String(s?.title??''),type:items.length&&nv===0?'photo':items.length&&nv===items.length?'video':'mixed',cat:String(s?.cat??''),count:items.length,cover:String(s?.cover??''),items}})}}
export function validateWork(w,def){if(!w)return false;const {sessions,categories=[],...rest}=w,{sessions:_,categories:__,...drest}=def;if(!validate(drest,rest,'work'))return false;
const t=x=>typeof x==='string'&&x.length<=300;
if(!Array.isArray(categories)||categories.length>50||!categories.every(c=>c&&t(c.id)&&c.id&&t(c.name)))return false;
return Array.isArray(sessions)&&sessions.length<=60&&sessions.every(s=>s.id.length>0&&s.id.length<40&&t(s.title)&&['photo','video','mixed'].includes(s.type)&&ok(MEDIA,s.cover)&&s.items.length<=500&&s.items.every(i=>t(i.title)&&(i.src?ok(MEDIA,i.src)&&ok(MEDIA,i.poster):i.img&&ok(MEDIA,i.img)&&ok(MEDIA,i.thumb))))}
export const validateSection=(k,v,DEF)=>k==='work'?validateWork(v,DEF.work):validate(DEF[k],v,k);
