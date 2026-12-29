import {cache} from 'react';import {CONTENT} from '@/data/site';import {db,fbConfigured} from '@/lib/firebase';import {validateSection,fill} from '@/lib/validate';import {toItems} from '@/lib/work';
// THE single entry point for all site data. Defaults live in data/site.js; whatever the client saves in the dashboard
// is stored in Firestore (collection "site", one document per section) and overrides the default — only if it validates.
export const getContent=cache(async()=>{const base={...CONTENT,work:toItems(CONTENT.work)};if(!fbConfigured())return base;
try{const snap=await db().collection('site').get(),out={...base};
snap.forEach(d=>{const k=d.id;if(!(k in CONTENT))return;try{const raw=JSON.parse(d.data().json),v=k==='work'?toItems(raw):fill(CONTENT[k],raw);if(validateSection(k,v,CONTENT))out[k]=v}catch{}});
out.site={...out.site,url:CONTENT.site.url,lang:CONTENT.site.lang};return out}catch(e){console.error('content read failed:',e.message);return base}});
export async function saveSection(k,v){const ref=db().doc('site/'+k),prev=await ref.get(),b=db().batch();
if(prev.exists){const old={json:prev.data().json,at:prev.data().updatedAt||null};b.set(db().doc('site_backup/'+k),old);
 // permanent copy of the old session-folders data: written once, never overwritten
 if(k==='work'&&Array.isArray(JSON.parse(old.json).sessions))b.set(db().doc('site_backup/work_sessions_v1'),old)}
b.set(ref,{json:JSON.stringify(v),updatedAt:new Date().toISOString()});await b.commit()}
