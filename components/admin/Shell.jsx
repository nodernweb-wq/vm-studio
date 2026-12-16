import Sidebar from './Sidebar';
export default function Shell({children}){return(<div dir="rtl" lang="ar" className="min-h-svh bg-ink text-white lg:grid lg:grid-cols-[17rem_1fr]"><Sidebar/><main className="min-w-0 px-4 pb-40 pt-6 lg:px-10 lg:pt-10">{children}</main></div>)}
