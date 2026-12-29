const dev=process.env.NODE_ENV!=='production';
const org=u=>{try{return u?new URL(u).origin:''}catch{return ''}};
const r2=org(process.env.R2_PUBLIC_URL),r2up='https://*.r2.cloudflarestorage.com';
const csp=["default-src 'self'",`script-src 'self' 'unsafe-inline'${dev?" 'unsafe-eval'":''}`,"style-src 'self' 'unsafe-inline'",`img-src 'self' data: blob: ${r2}`.trim(),`media-src 'self' blob: ${r2}`.trim(),"font-src 'self' data:",`connect-src 'self' ${r2up} ${r2}${dev?' ws: wss:':''}`.replace(/\s+/g,' ').trim(),"object-src 'none'","base-uri 'self'","form-action 'self'","frame-ancestors 'none'",...(dev?[]:['upgrade-insecure-requests'])].join('; ');
const sec=[{key:'Content-Security-Policy',value:csp},{key:'X-Content-Type-Options',value:'nosniff'},{key:'X-Frame-Options',value:'DENY'},{key:'Referrer-Policy',value:'strict-origin-when-cross-origin'},{key:'Permissions-Policy',value:'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()'},{key:'Cross-Origin-Opener-Policy',value:'same-origin'},...(dev?[]:[{key:'Strict-Transport-Security',value:'max-age=63072000; includeSubDomains; preload'}])];
const cache=[{key:'Cache-Control',value:'public, max-age=604800, stale-while-revalidate=86400'}];
export default {serverExternalPackages:['firebase-admin'],poweredByHeader:false,compress:true,reactStrictMode:true,
// Serve images as-is (no Vercel Image Optimization => no transformations quota).
images:{unoptimized:true},
async headers(){return[{source:'/:path*',headers:sec},...['images','work'].map(d=>({source:`/${d}/:p*`,headers:cache})),{source:'/admin/:p*',headers:[{key:'Cache-Control',value:'no-store'},{key:'X-Robots-Tag',value:'noindex, nofollow'}]},{source:'/api/:p*',headers:[{key:'Cache-Control',value:'no-store'}]}]}};
