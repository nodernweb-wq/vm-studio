import {NextResponse} from 'next/server';import {guard,fail} from '@/lib/auth';import {deleteUrls,r2Configured} from '@/lib/r2';
// Removes files we no longer use (keeps the free 10GB R2 storage from filling up). Only objects inside our own bucket path can be deleted.
export async function POST(r){const g=await guard(r,120);if(g)return g;if(!r2Configured())return fail(500,'r2');
const b=await r.json().catch(()=>({}));const urls=Array.isArray(b.urls)?b.urls.slice(0,1000):[];try{return NextResponse.json({ok:true,deleted:await deleteUrls(urls)})}catch{return fail(500,'delete')}}
