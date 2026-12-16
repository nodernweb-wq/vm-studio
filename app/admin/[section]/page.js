import {notFound} from 'next/navigation';import {SECTIONS} from '@/lib/sections';import {getContent} from '@/lib/content';import {CONTENT} from '@/data/site';import SectionEditor from '@/components/admin/SectionEditor';
export default async function SectionPage({params}){const {section}=await params,s=SECTIONS.find(x=>x.slug===section&&!x.custom);if(!s)notFound();
const c=await getContent(),pick=o=>Object.fromEntries(s.keys.map(k=>[k,o[k]]));
return<SectionEditor s={{title:s.title,desc:s.desc,keys:s.keys}} initial={pick(c)} def={pick(CONTENT)} r2Base={(process.env.R2_PUBLIC_URL||'').replace(/\/$/,'')}/>}
