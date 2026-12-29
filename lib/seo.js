export const viewport={themeColor:'#0a0a0a',width:'device-width',initialScale:1};
export const buildMetadata=c=>{const s=c.site,og='/og-logo?v='+encodeURIComponent(c.brand.logo);return{metadataBase:new URL(s.url),title:s.title,description:s.description,keywords:s.keywords,applicationName:s.name,authors:[{name:s.name}],alternates:{canonical:'/'},
openGraph:{type:'website',url:'/',siteName:s.name,locale:'en_US',title:s.title,description:s.description,images:[{url:og,type:'image/jpeg',width:1200,height:630,alt:s.name}]},
twitter:{card:'summary_large_image',title:s.title,description:s.description,images:[og]},
robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}}}};
export const buildJsonLd=c=>{const s=c.site,u=s.url;return{'@context':'https://schema.org','@graph':[
{'@type':['ProfessionalService','LocalBusiness'],'@id':u+'/#business',name:s.name,url:u,image:u+'/og.jpg',logo:u+'/icon.png',description:s.description,telephone:'+'+s.whatsapp,slogan:c.hero.title,address:{'@type':'PostalAddress',addressLocality:'Cairo',addressCountry:s.country},areaServed:[{'@type':'Country',name:'Egypt'},'Worldwide'],sameAs:[s.instagram.url,s.facebook.url].filter(Boolean),
 hasOfferCatalog:{'@type':'OfferCatalog',name:c.services.title,itemListElement:c.services.items.map(i=>({'@type':'Offer',itemOffered:{'@type':'Service',name:i.title,description:i.text}}))}},
{'@type':'WebSite','@id':u+'/#site',url:u,name:s.name,inLanguage:s.lang,publisher:{'@id':u+'/#business'}}]}};

