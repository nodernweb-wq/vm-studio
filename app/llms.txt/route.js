import {getContent} from '@/lib/content';
export async function GET(){const c=await getContent(),s=c.site;
const t=`# ${s.name}\n> ${s.description}\n\nLocation: ${s.location}\nSite: ${s.url}\nPhone / WhatsApp: ${s.phone}\nInstagram: ${s.instagram.url}\n\n## About\n${c.about.text}\n\n## Services\n${c.services.items.map(i=>`- ${i.title}: ${i.text}`).join('\n')}\n\n## Process\n${c.process.items.map(i=>`${i.n} ${i.title}: ${i.text}`).join('\n')}\n`;
return new Response(t,{headers:{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'public, max-age=3600'}})}
