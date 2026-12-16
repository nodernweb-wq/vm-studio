'use client';
import {useEffect,useRef} from 'react';
// One IntersectionObserver for all `.reveal` elements + a scroll progress bar. No libraries.
export default function Motion(){const bar=useRef(null);
useEffect(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
const root=document.documentElement,seen=new Set();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.setAttribute('data-in','');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
const scan=()=>document.querySelectorAll('.reveal').forEach(el=>{if(seen.has(el))return;seen.add(el);
 el.style.setProperty('--s',[...el.parentElement.children].indexOf(el)%4);
 if(el.getBoundingClientRect().bottom<0)el.setAttribute('data-in','');else io.observe(el)});
scan();root.setAttribute('data-motion','');
const mo=new MutationObserver(scan),main=document.querySelector('main');if(main)mo.observe(main,{childList:true,subtree:true});
let raf=0;const draw=()=>{raf=0;const max=root.scrollHeight-innerHeight;if(bar.current)bar.current.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`};
const on=()=>{if(!raf)raf=requestAnimationFrame(draw)};addEventListener('scroll',on,{passive:true});draw();
return()=>{io.disconnect();mo.disconnect();removeEventListener('scroll',on);cancelAnimationFrame(raf);root.removeAttribute('data-motion')}},[]);
return<div ref={bar} aria-hidden style={{transform:'scaleX(0)'}} className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-gold to-gold2"/>}
