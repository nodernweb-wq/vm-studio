import {TUPLES,LINK_PATHS,MEDIA_KEYS,LINK_KEYS,ENUMS} from '@/lib/schema';
import {toItems,CAT_ICONS} from '@/lib/work';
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
// ---- Work: a free-form media list, so it's normalised + validated separately
export function normalizeWork(w){if(!w||typeof w!=='object'||!(Array.isArray(w.items)||Array.isArray(w.sessions)))return null;const n=toItems(w);
return{...n,categories:n.categories.map(c=>({id:String(c?.id??''),name:String(c?.name??'').trim(),hero:c?.hero!==false,icon:Object.hasOwn(CAT_ICONS,c?.icon)?c.icon:''})).filter(c=>c.name)}}
export function validateWork(w,def){if(!w)return false;const {items,categories=[],...rest}=w,{sessions:_,items:__,categories:___,...drest}=def;if(!validate(drest,rest,'work'))return false;
const t=x=>typeof x==='string'&&x.length<=300;
if(!Array.isArray(categories)||categories.length>50||!categories.every(c=>c&&t(c.id)&&c.id&&t(c.name)))return false;
return Array.isArray(items)&&items.length<=2000&&items.every(i=>i&&t(i.title)&&t(i.cat)&&(i.src?ok(MEDIA,i.src)&&ok(MEDIA,i.poster):i.img&&ok(MEDIA,i.img)&&ok(MEDIA,i.thumb)))}
export const validateSection=(k,v,DEF)=>k==='work'?validateWork(v,DEF.work):validate(DEF[k],v,k);
