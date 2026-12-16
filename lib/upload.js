// Browser-side upload helpers. Images up to 30MB are uploaded in original quality (only bigger ones are compressed),
// videos are uploaded as-is (≤100MB) and get an automatic poster frame. Files go straight to Cloudflare R2 via a presigned URL.
export const MAX_VIDEO_MB=100,MAX_VIDEO=MAX_VIDEO_MB*1024*1024;
const ERR={size:'الملف أكبر من المسموح',type:'نوع الملف غير مدعوم',r2:'Cloudflare R2 غير مُعدّ (راجع المتغيرات)',cors:'فشل الرفع — تأكد من إعداد CORS للـ bucket في R2',decode:'تعذّر قراءة الصورة (استخدم JPG / PNG / WebP)',rate:'محاولات كثيرة، انتظر دقيقة',auth:'انتهت الجلسة، أعد تسجيل الدخول'};
export const MAX_IMAGE_MB=30,MAX_IMAGE=MAX_IMAGE_MB*1024*1024;
export const errMsg=e=>ERR[e&&e.message]||'حدث خطأ أثناء الرفع';
async function toBlob(file,edge,q){let bm;try{bm=await createImageBitmap(file)}catch{throw new Error('decode')}
const s=Math.min(1,edge/Math.max(bm.width,bm.height)),w=Math.max(1,Math.round(bm.width*s)),h=Math.max(1,Math.round(bm.height*s)),c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bm,0,0,w,h);if(bm.close)bm.close();
let b=await new Promise(r=>c.toBlob(r,'image/webp',q));if(!b||b.type!=='image/webp')b=await new Promise(r=>c.toBlob(r,'image/jpeg',q));if(!b)throw new Error('decode');return b}
async function sign(kind,type,size){const r=await fetch('/api/r2/sign',{method:'POST',body:JSON.stringify({kind,type,size})});if(r.status===401)throw new Error('auth');if(r.status===429)throw new Error('rate');if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.error==='r2'?'r2':'type')}return r.json()}
function put(blob,kind,onP){return sign(kind,blob.type,blob.size).then(s=>new Promise((res,rej)=>{const x=new XMLHttpRequest();x.open('PUT',s.uploadUrl);x.setRequestHeader('Content-Type',blob.type);x.upload.onprogress=e=>{if(e.lengthComputable&&onP)onP(e.loaded/e.total)};x.onload=()=>x.status<300?res(s.publicUrl):rej(new Error('cors'));x.onerror=()=>rej(new Error('cors'));x.send(blob)}))}
function posterOf(file,w=720){return new Promise(res=>{const v=document.createElement('video'),u=URL.createObjectURL(file);let done=false;const fin=b=>{if(done)return;done=true;URL.revokeObjectURL(u);res(b)};
v.preload='metadata';v.muted=true;v.playsInline=true;v.src=u;v.onloadedmetadata=()=>{v.currentTime=Math.min(1,(v.duration||2)/4)};
v.onseeked=()=>{try{const s=Math.min(1,w/v.videoWidth),c=document.createElement('canvas');c.width=Math.round(v.videoWidth*s);c.height=Math.round(v.videoHeight*s);c.getContext('2d').drawImage(v,0,0,c.width,c.height);c.toBlob(b=>fin(b),'image/webp',.8)}catch{fin(null)}};v.onerror=()=>fin(null);setTimeout(()=>fin(null),15000)})}
async function prepare(file){if(file.size<=MAX_IMAGE&&['image/jpeg','image/png','image/webp'].includes(file.type))return file;
for(const [edge,q] of [[8000,.95],[6500,.92],[5000,.9],[4000,.86]]){const b=await toBlob(file,edge,q);if(b.size<=MAX_IMAGE)return b}throw new Error('size')}
export async function uploadImage(file,edge,onP){return put(await prepare(file),'image',onP)}
export async function uploadPhoto(file,onP){const full=await prepare(file),th=await toBlob(file,900,.85);const img=await put(full,'image',p=>onP&&onP(p*.9));const thumb=await put(th,'image',p=>onP&&onP(.9+p*.1));return{img,thumb}}
export async function uploadVideo(file,onP){if(file.size>MAX_VIDEO)throw new Error('size');const type=file.type||(/\.mp4$/i.test(file.name)?'video/mp4':/\.webm$/i.test(file.name)?'video/webm':'');if(!['video/mp4','video/webm'].includes(type))throw new Error('type');
const pb=await posterOf(file),src=await put(file.slice(0,file.size,type),'video',p=>onP&&onP(p*.93));const poster=pb?await put(pb,'image',p=>onP&&onP(.93+p*.07)):'';return{src,poster}}
