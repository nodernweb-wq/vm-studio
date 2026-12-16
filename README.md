# VM Studio — Next.js 15 + Tailwind (no dashboard)
npm i && npm run dev
ALL data lives in ONE file: data/site.js (read through lib/content.js → ready for a dashboard later). Components contain no content.
Already placed from your logo: public/images/logo-mark.webp + logo.webp. No other images were created. You add:
- public/work/session-<n>/cover.webp           (card cover for each session)
- public/work/session-<n>/1.webp … <count>.webp (photo sessions)     ← count is set in data/site.js: session(n,'photo',count,title)
- public/work/session-<n>/1.mp4 … + 1.webp (poster for each reel)   (video sessions)
- public/images/studio-team.webp (About photo, 4:3) · public/og.jpg 1200x630 · app/icon.png 512x512 · app/apple-icon.png 180x180
In-app browsers (Facebook / Instagram / Messenger / TikTok) that enlarge text: handled by lib/inapp.js (only runs inside those browsers; test with ?zdebug).

## Dashboard (/admin) — setup
Text content → Firebase (Firestore, one doc per section in collection `site`). Images/videos → Cloudflare R2. Login → Firebase Auth (only ADMIN_UID).
1. Firebase: create project → Firestore (rules: `allow read, write: if false;`) → Auth email/password + ONE admin user (copy its UID → ADMIN_UID) → service-account key + Web API key.
2. Cloudflare R2: create a bucket → enable public access (custom domain recommended, or r2.dev) → create an API token (Object Read & Write) → fill R2_* in .env.local / Vercel.
3. R2 bucket → Settings → CORS policy:
   [{"AllowedOrigins":["https://YOUR-DOMAIN","http://localhost:3000"],"AllowedMethods":["PUT","GET","HEAD"],"AllowedHeaders":["content-type"],"MaxAgeSeconds":3600}]
4. Open /admin. Limits: video ≤100MB (enforced on the server), photos are resized to WebP in the browser before upload.
