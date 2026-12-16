import {NextResponse} from 'next/server';import {revalidatePath} from 'next/cache';import {guard,fail} from '@/lib/auth';import {CONTENT} from '@/data/site';import {saveSection} from '@/lib/content';import {validateSection,normalizeWork} from '@/lib/validate';
// Saves one or more sections. Every section is validated against the default's shape before it is written.
export async function POST(r){const g=await guard(r);if(g)return g;if(+r.headers.get('content-length')>3e6)return fail(413,'size');
let b;try{b=await r.json()}catch{return fail(400,'json')}
const s=b?.sections;if(!s||typeof s!=='object'||Array.isArray(s))return fail(400,'sections');const out={};
for(const [k,v0] of Object.entries(s)){if(!(k in CONTENT))return fail(400,'key:'+k);let v=v0;
if(k==='site'&&v&&typeof v==='object')v={...v,url:CONTENT.site.url,lang:CONTENT.site.lang};
if(k==='work')v=normalizeWork(v);
if(!validateSection(k,v,CONTENT))return fail(400,'invalid:'+k);out[k]=v}
for(const [k,v] of Object.entries(out))await saveSection(k,v);
revalidatePath('/','layout');return NextResponse.json({ok:true,saved:Object.keys(out)})}
