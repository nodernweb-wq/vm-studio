import {getContent} from '@/lib/content';import {buildJsonLd} from '@/lib/seo';
import Header from '@/components/Header';import Hero from '@/components/Hero';import Brands from '@/components/Brands';import Work from '@/components/Work';import Services from '@/components/Services';import Process from '@/components/Process';import About from '@/components/About';import Reviews from '@/components/Reviews';import Contact from '@/components/Contact';import Footer from '@/components/Footer';import ChatFab from '@/components/ChatFab';import Motion from '@/components/Motion';
export const revalidate=3600;
export default async function Page(){const c=await getContent();
return(<><Motion/><Header c={c}/><main><Hero c={c}/><Brands c={c}/><Work c={c}/><Services c={c}/><Process c={c}/><About c={c}/><Reviews c={c}/><Contact c={c}/></main><Footer c={c}/><ChatFab c={c}/>
<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(buildJsonLd(c)).replace(/</g,'\\u003c')}}/></>)}
