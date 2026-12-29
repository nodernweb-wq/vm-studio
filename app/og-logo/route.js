import sharp from 'sharp';import {getContent} from '@/lib/content';
// Link preview image (WhatsApp, Facebook...): the logo from the dashboard, centred on the site background.
export const dynamic='force-dynamic';
export async function GET(r){const logo=(await getContent()).brand.logo;
try{const res=await fetch(new URL(logo,r.url));if(!res.ok)throw new Error('logo '+res.status);
const mark=await sharp(Buffer.from(await res.arrayBuffer())).resize(520,500,{fit:'inside'}).png().toBuffer();
const out=await sharp({create:{width:1200,height:630,channels:3,background:'#0a0a0a'}}).composite([{input:mark}]).jpeg({quality:88}).toBuffer();
return new Response(out,{headers:{'Content-Type':'image/jpeg','Cache-Control':'public, max-age=3600, s-maxage=86400'}})}
catch(e){console.error('og-logo:',e.message);return Response.redirect(new URL('/og.jpg',r.url),302)}}
