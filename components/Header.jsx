import Img from './ui/Img';import MobileMenu from './MobileMenu';
export default function Header({c}){return(<div className="nav-in sticky top-0 z-50 border-b border-line bg-ink/85 backdrop-blur"><div className="relative mx-auto flex h-[var(--nav)] max-w-6xl items-center justify-between gap-3 px-4 lg:px-8">
<a href="#top" aria-label={c.ui.home}><Img src={c.brand.mark} alt={c.site.name} width={44} height={35} priority className="h-8 w-auto"/></a>
<nav aria-label="Main" className="hidden items-center gap-10 text-[.75rem] font-semibold uppercase tracking-[.2em] text-mute lg:flex">{c.nav.map(([t,h])=><a key={h} href={h} className="transition hover:text-gold">{t}</a>)}</nav>
<div className="flex items-center gap-2"><a href={c.headerCta[1]} className="btn btn-gold !px-4 !py-2.5 !text-[.6875rem]">{c.headerCta[0]}</a><MobileMenu links={c.nav} label={c.ui.menu}/></div></div></div>)}
