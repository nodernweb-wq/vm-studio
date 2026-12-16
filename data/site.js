// ════════════════════════════════════════════════════════════════
//  SINGLE SOURCE OF TRUTH — every text, link, list, number and media path of the site lives here.
//  Components contain NO content. (Later: replace lib/content.js to read this same shape from a dashboard/DB.)
// ════════════════════════════════════════════════════════════════
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
// Session folder → public/work/session-<n>/cover.webp · photos: 1.webp … · videos: 1.mp4 + 1.webp (poster) …
const session=(n,type,count,title)=>{const d=`/work/session-${n}`;return{id:`s${n}`,title,type,count,cover:`${d}/cover.webp`,
items:type==='photo'?seq(count,i=>({img:`${d}/${i}.webp`,title:`${title} — photo ${i}`})):seq(count,i=>({src:`${d}/${i}.mp4`,poster:`${d}/${i}.webp`,title:`${title} — reel ${i}`}))}};

export const CONTENT={
site:{lang:'en',name:'VM Studio',url:process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_PROJECT_PRODUCTION_URL?'https://'+process.env.VERCEL_PROJECT_PRODUCTION_URL:'http://localhost:3000'),
phone:'01155664881',whatsapp:'201155664881',location:'Cairo, Egypt',country:'EG',
instagram:{handle:'@vmstudio11',url:'https://www.instagram.com/vmstudio11'},facebook:{label:'Facebook / VM Studio',url:''}, // ← حط رابط الفيسبوك
title:'VM Studio | Fashion Photography & Video in Cairo, Egypt',
description:'VM Studio is a Cairo fashion photography and video studio: campaigns, lookbooks, editorial shoots and reels for Egyptian fashion brands. 4 years on set, real shoots, no AI.',
keywords:['fashion photography Cairo','fashion photographer Egypt','lookbook photography Cairo','campaign photography Egypt','fashion video production Cairo','fashion reels Egypt','clothing brand photoshoot','VM Studio','تصوير فاشون القاهرة','استوديو تصوير ملابس','تصوير لوك بوك','تصوير ريلز','مصور أزياء']},
ui:{menu:'Menu',close:'Close',play:'Play',home:'VM Studio — home',back:'Back to session',prev:'Previous',next:'Next',openSession:'Open session',whatsappAria:'Chat on WhatsApp',empty:'Content coming soon.'},
brand:{mark:'/images/logo-mark.webp',logo:'/images/logo.webp'},
nav:[['Work','#work'],['Services','#services'],['About','#about'],['Contact','#contact']],
headerCta:['BOOK A SHOOT','#contact'],
hero:{bg:'logo',eyebrow:'CAIRO, EGYPT • FASHION PRODUCTION',title:'We Shape Fashion Through the Lens.',text:'Fashion photography & video in Cairo. 4 years, real shoots, no AI.',cta1:['BOOK A SHOOT','#contact'],cta2:['VIEW OUR WORK','#work']},
stats:{label:'Studio facts',items:['4 Years','Many Brands Shot','Photo + Video','100% Real, No AI'],note:"Trusted by fashion brands across Egypt, and we've also shot for brands abroad."},
brands:{label:'TRUSTED BY FASHION BRANDS',items:['KAIRO ATELIER','NILE LINEN']}, // ← ضيف أسماء العملاء الحقيقية
work:{label:'SESSION FOLDERS',title:'Our Work',filters:{all:'ALL',photo:'PHOTO',video:'VIDEO'},units:{photo:'photos',video:'reels'},badges:{photo:'PHOTO',video:'VIDEO'},pageSize:6,more:'VIEW ALL SESSIONS',
sessions:[session(1,'photo',18,'Session 01 — Editorial'),session(2,'photo',22,'Session 02 — Lookbook'),session(3,'video',6,'Session 03 — Campaign Reels'),session(4,'photo',14,'Session 04 — Street Style'),session(5,'video',5,'Session 05 — Studio Reels'),session(6,'photo',16,'Session 06 — Portraits')]},
services:{label:'WHAT WE DO',title:'Services',items:[
{icon:'camera',title:'Fashion Photography',text:'Editorial portraits and studio imagery with true fabric color and drape.'},
{icon:'video',title:'Video Shots & Reels',text:'Cinematic campaign films and vertical social reels shot on cinema rigs.'},
{icon:'book',title:'Campaigns & Lookbooks',text:'Complete seasonal shoots in our Cairo studio or scouted locations.'},
{icon:'sliders',title:'Creative Direction & Retouching',text:'Concept, styling, color grading, and natural magazine-grade finishing.'}]},
process:{label:'PROCESS',title:'How It Works',items:[{n:'01',title:'Brief',text:'Share your collection, mood, and launch timeline.'},{n:'02',title:'Planning & Styling',text:'We lock models, locations, lighting, and shot list.'},{n:'03',title:'Shoot Day',text:'Real cameras, real crew, tethered review on set.'},{n:'04',title:'Fast Delivery',text:'Edited stills and reels delivered ready for launch.'}]},
about:{label:'ABOUT THE STUDIO',title:'Founded in Cairo. Four Years on Set.',text:'Founded in Cairo four years ago, VM Studio partners with Egyptian fashion brands—and select labels abroad—to produce campaigns, lookbooks, and reels with genuine craft.',callout:'Real photographers. Real creativity. No AI-generated images.',img:'/images/studio-team.webp',imgAlt:'VM Studio photography and production team in Cairo'},
reviews:{label:'CLIENT REVIEWS',title:'Trusted by Brand Owners',items:[
{quote:"VM Studio understood our fabric and silhouette from the first frame. Their Cairo shoot gave our winter drop an international editorial presence.",name:'Nour El-Din',role:'FOUNDER, KAIRO ATELIER • CAIRO'}]}, // ← ضيف باقي التقييمات الحقيقية
contact:{id:'contact',label:'GET IN TOUCH',title:'Book a Shoot',text:'Ready to shoot your next collection? Message us on WhatsApp or send your brief below.',waBtn:'WHATSAPP US NOW',waMsg:"Hello VM Studio, I'd like to book a shoot.",
form:{name:['NAME','Your name'],brand:['BRAND','Clothing brand name'],phone:['PHONE','010 XXXX XXXX'],service:['SERVICE',['Photo','Video','Photo + Video','Campaign / Lookbook']],message:['MESSAGE','Collection details, preferred dates...'],submit:'SEND INQUIRY',intro:"Hello VM Studio, I'd like to book a shoot.",hint:'Your inquiry opens in WhatsApp.'}},
footer:{nav:[['WORK','#work'],['SERVICES','#services'],['ABOUT','#about'],['CONTACT','#contact']],rights:'VM Studio. All rights reserved.',tag:'Cairo, Egypt • 100% Real Shoots, No AI'}};
