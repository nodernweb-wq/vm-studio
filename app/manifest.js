import {getContent} from '@/lib/content';
export default async function manifest(){const s=(await getContent()).site;return{name:s.name,short_name:s.name,start_url:'/',display:'standalone',background_color:'#0a0a0a',theme_color:'#0a0a0a'}}
