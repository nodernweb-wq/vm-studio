import {cache} from 'react';import {CONTENT} from '@/data/site';import {db,fbConfigured} from '@/lib/firebase';import {validateSection,fill} from '@/lib/validate';
// THE single entry point for all site data. Defaults live in data/site.js; whatever the client saves in the dashboard
// is stored in Firestore (collection "site", one document per section) and overrides the default — only if it validates.
export const getContent=cache(async()=>{if(!fbConfigured())return CONTENT;
try{const snap=await db().collection('site').get(),out={...CONTENT};
snap.forEach(d=>{const k=d.id;if(!(k in CONTENT))return;try{const raw=JSON.parse(d.data().json),v=k==='work'?raw:fill(CONTENT[k],raw);if(validateSection(k,v,CONTENT))out[k]=v}catch{}});
out.site={...out.site,url:CONTENT.site.url,lang:CONTENT.site.lang};return out}catch(e){console.error('content read failed:',e.message);return CONTENT}});
export async function saveSection(k,v){const ref=db().doc('site/'+k),prev=await ref.get(),b=db().batch();
if(prev.exists)b.set(db().doc('site_backup/'+k),{json:prev.data().json,at:prev.data().updatedAt||null});
b.set(ref,{json:JSON.stringify(v),updatedAt:new Date().toISOString()});await b.commit()}
