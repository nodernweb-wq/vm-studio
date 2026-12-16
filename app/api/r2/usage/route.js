import {NextResponse} from 'next/server';import {guard,fail} from '@/lib/auth';import {db,fbConfigured} from '@/lib/firebase';import {CONTENT} from '@/data/site';
import {S3Client,ListObjectsV2Command,DeleteObjectsCommand} from '@aws-sdk/client-s3';
export const dynamic='force-dynamic';
// Files newer than this are never deletable: they may be uploaded in an editor that hasn't been saved yet.
const GRACE=60*60*1000;
// The bucket is shared with another client's site (uploads/). This page may only ever list or delete files under this prefix.
const PREFIX='vm/';
function cfg(){const e=process.env,c={endpoint:e.R2_ENDPOINT||(e.R2_ACCOUNT_ID&&`https://${e.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`),key:e.R2_ACCESS_KEY_ID,secret:e.R2_SECRET_ACCESS_KEY,bucket:e.R2_BUCKET||e.R2_BUCKET_NAME};
const names={endpoint:'R2_ACCOUNT_ID',key:'R2_ACCESS_KEY_ID',secret:'R2_SECRET_ACCESS_KEY',bucket:'R2_BUCKET'};return{...c,missing:Object.keys(names).filter(k=>!c[k]).map(k=>names[k])}}
// All text that may reference a file: every Firestore collection (except backups) + the default content.
async function references(){const out=[JSON.stringify(CONTENT)],cols=(await db().listCollections()).filter(c=>c.id!=='site_backup');
for(const c of cols)(await c.get()).forEach(d=>out.push(JSON.stringify(d.data())));
if(!cols.some(c=>c.id==='site'))throw new Error('no site collection');return out.join('\n')}
async function scan(s3,Bucket){const text=await references(),base=(process.env.R2_PUBLIC_URL||'').replace(/\/$/,''),files=[];let t;
do{const r=await s3.send(new ListObjectsV2Command({Bucket,Prefix:PREFIX,ContinuationToken:t}));
for(const o of r.Contents||[]){const k=o.Key;if(!k.startsWith(PREFIX))continue;const used=[k,encodeURI(k),encodeURIComponent(k)].some(x=>text.includes('/'+x));
files.push({key:k,size:o.Size||0,url:base?`${base}/${encodeURI(k)}`:'',used,fresh:Date.now()-new Date(o.LastModified).getTime()<GRACE})}
t=r.IsTruncated?r.NextContinuationToken:null}while(t);return files}
export async function POST(r){const g=await guard(r,400);if(g)return g;
const c=cfg();if(c.missing.length)return fail(500,'env: '+c.missing.join(', '));if(!fbConfigured())return fail(500,'firebase');
const b=await r.json().catch(()=>({})),s3=new S3Client({region:'auto',endpoint:c.endpoint,credentials:{accessKeyId:c.key,secretAccessKey:c.secret}});
try{let files=await scan(s3,c.bucket),deleted=0;
if(Array.isArray(b.delete)){const ask=new Set(b.delete),dead=files.filter(f=>ask.has(f.key)&&f.key.startsWith(PREFIX)&&!f.used&&!f.fresh),gone=new Set();
 for(let i=0;i<dead.length;i+=1000){const part=dead.slice(i,i+1000),res=await s3.send(new DeleteObjectsCommand({Bucket:c.bucket,Delete:{Objects:part.map(f=>({Key:f.key}))}})),bad=new Set((res.Errors||[]).map(x=>x.Key));part.forEach(f=>bad.has(f.key)||gone.add(f.key))}
 deleted=gone.size;files=files.filter(f=>!gone.has(f.key))}
return NextResponse.json({ok:true,files,deleted})}catch(e){console.error('r2 usage:',e);return fail(500,'scan')}}
