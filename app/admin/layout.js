import Login from '@/components/admin/Login';import Shell from '@/components/admin/Shell';import {isAdmin} from '@/lib/auth';
export const metadata={title:'لوحة التحكم — VM Studio',robots:{index:false,follow:false}};
export const dynamic='force-dynamic';
export default async function AdminLayout({children}){if(!await isAdmin())return<div dir="rtl" lang="ar" className="grid min-h-svh place-items-center bg-ink p-5 text-white"><Login/></div>;return<Shell>{children}</Shell>}
