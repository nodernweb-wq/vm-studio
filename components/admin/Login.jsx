'use client';
import {useState} from 'react';
const f='w-full border border-line bg-panel px-4 py-3.5 text-base text-white outline-none focus:border-gold';
export default function Login(){const [err,setErr]=useState(''),[busy,setBusy]=useState(false);
async function go(e){e.preventDefault();setBusy(true);setErr('');const d=new FormData(e.currentTarget);const r=await fetch('/api/login',{method:'POST',body:JSON.stringify({email:d.get('email'),password:d.get('password')})});
if(r.ok)return location.reload();setBusy(false);setErr(r.status===429?'محاولات كثيرة. حاول بعد قليل.':r.status===500?'لم يتم إعداد Firebase (راجع README)':'البريد أو كلمة المرور غير صحيحة')}
return(<form onSubmit={go} className="grid w-full max-w-sm gap-4 border border-gold/30 bg-panel p-6"><h1 className="font-serif text-3xl text-gold">لوحة التحكم</h1><p className="-mt-2 text-sm text-mute">VM Studio</p>
<input name="email" type="email" required autoFocus autoComplete="username" dir="ltr" placeholder="البريد الإلكتروني" className={f}/><input name="password" type="password" required autoComplete="current-password" dir="ltr" placeholder="كلمة المرور" className={f}/>
{err&&<p role="alert" className="text-sm text-red-400">{err}</p>}<button disabled={busy} className="bg-gold px-5 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold2 disabled:opacity-60">{busy?'...':'دخول'}</button></form>)}
