import {getContent} from '@/lib/content';
export default async function sitemap(){return[{url:(await getContent()).site.url,lastModified:new Date(),changeFrequency:'monthly',priority:1}]}
