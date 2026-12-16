'use client';
import Link from 'next/link';import {usePathname} from 'next/navigation';import {SECTIONS} from '@/lib/sections';
export default function Sidebar(){const p=usePathname();
async function out(){await fetch('/api/login',{method:'DELETE'});location.assign('/admin')}
return(<aside className="border-b border-line bg-panel lg:sticky lg:top-0 lg:h-svh lg:overflow-y-auto lg:border-b-0 lg:border-e">
<div className="flex items-center justify-between gap-3 px-4 py-3 lg:block lg:px-5 lg:py-6"><Link href="/admin" className="font-serif text-xl text-gold">VM Studio · لوحة التحكم</Link><div className="flex gap-4 text-xs lg:mt-3"><a href="/" target="_blank" rel="noopener" className="text-mute hover:text-gold">عرض الموقع ↗</a><button type="button" onClick={out} className="text-mute hover:text-gold">خروج</button></div></div>
<nav aria-label="أقسام اللوحة" className="flex gap-1 overflow-x-auto px-3 pb-3 lg:flex-col lg:pb-8">{SECTIONS.map(s=>{const on=p===`/admin/${s.slug}`;return<Link key={s.slug} href={`/admin/${s.slug}`} aria-current={on?'page':undefined} className={`shrink-0 whitespace-nowrap px-3 py-2.5 text-sm transition ${on?'bg-gold font-semibold text-ink':'text-white/80 hover:bg-white/5'}`}>{s.title}</Link>})}</nav></aside>)}
