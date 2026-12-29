// Work = one flat, ordered list of items. Old data (session folders) is flattened on the fly; no file is deleted.
const str=x=>String(x??'');
const one=(i,cat)=>i?.src?{src:str(i.src),poster:str(i.poster),title:str(i.title),cat}:{img:str(i?.img),thumb:str(i?.thumb),title:str(i?.title),cat};
export function toItems(w){if(!w||typeof w!=='object')return w;const {sessions,items,categories,...rest}=w;
let list;
if(Array.isArray(items))list=items.map(i=>one(i,str(i?.cat)));
else list=(Array.isArray(sessions)?sessions:[]).flatMap(s=>{const own=Array.isArray(s?.items)?s.items:[],cat=str(s?.cat),out=own.map(i=>one(i,cat)),c=str(s?.cover);
 // a custom uploaded cover is a photo of its own: keep it, otherwise it would show up as "unused" in storage
 if(c.startsWith('https://')&&!own.some(i=>[i.img,i.thumb,i.src,i.poster].includes(c)))out.unshift({img:c,thumb:c,title:str(s?.title)||'cover',cat});
 return out});
return{...rest,categories:Array.isArray(categories)?categories:[],items:list}}
export const CAT_ICONS={camera:'كاميرا',video:'فيديو',film:'فيلم',star:'نجمة',book:'ألبوم',sliders:'كواليس'};
