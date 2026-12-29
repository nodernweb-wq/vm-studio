'use client';
import Icon from './ui/Icon';
// Hero shortcuts: one button per category (chosen in the dashboard). Opens the gallery filtered to that category.
export default function CatButtons({c}){const w=c.work,list=(w.categories||[]).filter(k=>k.hero!==false&&w.items.some(i=>i.cat===k.id));
if(!list.length)return null;
return(<nav aria-label={w.title} className="fade-u mt-4 flex flex-wrap justify-center gap-2" style={{'--d':'.8s'}}>{list.map(k=><a key={k.id} href="#work" dir="auto" onClick={()=>dispatchEvent(new CustomEvent('vm:cat',{detail:k.id}))} className="inline-flex items-center gap-2 rounded-full border border-gold/60 bg-black/50 px-5 py-2.5 text-[.6875rem] font-semibold uppercase tracking-[.16em] text-white backdrop-blur transition hover:bg-gold hover:text-ink">{k.icon&&<Icon n={k.icon} className="h-4 w-4"/>}{k.name}</a>)}</nav>)}
