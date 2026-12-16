import './globals.css';
import {Inter,Cormorant_Garamond} from 'next/font/google';
import {getContent} from '@/lib/content';import {buildMetadata,viewport as vp} from '@/lib/seo';import {INAPP_FIX} from '@/lib/inapp';
const inter=Inter({subsets:['latin'],display:'swap',variable:'--font-inter'});
const serif=Cormorant_Garamond({subsets:['latin'],weight:['500','600'],style:['normal','italic'],display:'swap',variable:'--font-serif'});
export async function generateMetadata(){return buildMetadata(await getContent())}
export const viewport=vp;
export default async function RootLayout({children}){const c=await getContent();return(<html lang={c.site.lang} className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:INAPP_FIX}}/></head><body>{children}</body></html>)}
