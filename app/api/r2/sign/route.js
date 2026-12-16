import {NextResponse} from 'next/server';import {guard,fail} from '@/lib/auth';import {signPut,r2Configured} from '@/lib/r2';
// Returns a short-lived presigned PUT URL: the browser uploads straight to R2 (no Vercel body limit). Video ≤100MB, images ≤10MB.
export async function POST(r){const g=await guard(r,400);if(g)return g;if(!r2Configured())return fail(500,'r2');
const b=await r.json().catch(()=>({}));try{return NextResponse.json({ok:true,...await signPut(b.kind,b.type,b.size)})}catch{return fail(400,'rejected')}}
