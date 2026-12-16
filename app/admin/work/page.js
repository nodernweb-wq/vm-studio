import {getContent} from '@/lib/content';import {CONTENT} from '@/data/site';import WorkEditor from '@/components/admin/WorkEditor';
export default async function WorkPage(){const c=await getContent();return<WorkEditor initial={c.work} def={{work:CONTENT.work}} r2Base={(process.env.R2_PUBLIC_URL||'').replace(/\/$/,'')}/>}
