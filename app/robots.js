import {getContent} from '@/lib/content';
const r={allow:'/'};
export default async function robots(){const u=(await getContent()).site.url;return{rules:[{userAgent:'*',...r},{userAgent:['GPTBot','OAI-SearchBot','ChatGPT-User','ClaudeBot','Claude-SearchBot','PerplexityBot','Google-Extended','Applebot-Extended'],...r}],sitemap:u+'/sitemap.xml',host:u}}
