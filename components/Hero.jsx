import Icon from './ui/Icon';import Stats from './Stats';import CatButtons from './CatButtons';
const d=s=>({'--d':s});
// One stage = hero + stats strip, always exactly (viewport height − navbar). The logo is the background of the whole stage;
// the hero takes whatever height is left after the stats strip (flex-1), so it stays correct on every screen size.
export default function Hero({c}){const h=c.hero;return(<div className="relative isolate flex min-h-[max(36rem,calc(100svh-var(--nav)))] flex-col overflow-hidden">
<div aria-hidden className="absolute inset-0 -z-10 grid place-items-center"><div className="wm aspect-[700/660] max-h-[96%] w-[min(92vw,44rem)] bg-contain bg-center bg-no-repeat" style={{backgroundImage:`url(${c.brand[h.bg]})`}}/></div>
<header id="top" className="flex min-h-0 flex-1 items-center justify-center px-5 text-center"><div className="mx-auto max-w-3xl py-6"><p className="label fade-u" style={d('.2s')}>{h.eyebrow}</p>
<h1 className="fade-u mt-4 font-serif text-[clamp(2rem,min(9vw,8.2svh),4.6rem)] font-medium leading-[1.1]" style={d('.35s')}>{h.title}</h1>
<p className="fade-u mx-auto mt-4 max-w-md text-[.9375rem] leading-7 text-mute" style={d('.5s')}>{h.text}</p>
<div className="fade-u mt-7 flex justify-center gap-2 sm:gap-3 [&>a]:min-w-0 [&>a]:flex-1 sm:[&>a]:flex-none max-sm:[&>a]:px-2 max-sm:[&>a]:text-[.625rem] max-sm:[&>a]:tracking-[.08em]" style={d('.65s')}><a href={h.cta1[1]} className="btn btn-gold"><Icon n="calendar" className="h-4 w-4"/>{h.cta1[0]}</a><a href={h.cta2[1]} className="btn btn-line">{h.cta2[0]}</a></div><CatButtons c={c}/></div></header>
<Stats c={c}/></div>)}

