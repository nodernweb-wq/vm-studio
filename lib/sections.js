// One dashboard page per entry. `keys` = the content sections edited on that page.
export const SECTIONS=[
{slug:'general',title:'المعلومات العامة و SEO',desc:'اسم الاستوديو، الهاتف، واتساب، الروابط، عنوان الموقع ووصفه وكلمات البحث',keys:['site']},
{slug:'identity',title:'اللوجو والقائمة',desc:'اللوجو، روابط القائمة العلوية، وزر الهيدر',keys:['brand','nav','headerCta']},
{slug:'hero',title:'الواجهة (Hero)',desc:'العنوان الرئيسي، الأزرار، وخلفية اللوجو',keys:['hero']},
{slug:'stats',title:'الأرقام',desc:'الأرقام تحت الواجهة (4 Years…)',keys:['stats']},
{slug:'brands',title:'البراندات',desc:'أسماء العملاء في الشريط المتحرك',keys:['brands']},
{slug:'work',title:'الأعمال (الجلسات)',desc:'الجلسات، رفع الصور والفيديوهات، واختيار الكفر',keys:['work'],custom:true},
{slug:'services',title:'الخدمات',desc:'كروت الخدمات',keys:['services']},
{slug:'process',title:'خطوات العمل',desc:'How It Works',keys:['process']},
{slug:'about',title:'عن الاستوديو',desc:'النص، الجملة المميزة، وصورة الفريق',keys:['about']},
{slug:'reviews',title:'آراء العملاء',desc:'التقييمات',keys:['reviews']},
{slug:'contact',title:'التواصل والفورم',desc:'نصوص قسم التواصل وحقول الفورم',keys:['contact']},
{slug:'footer',title:'الفوتر',desc:'روابط ونصوص الفوتر',keys:['footer']},
{slug:'storage',title:'المساحة والاستهلاك',desc:'استهلاك Cloudflare R2 وحذف الصور والفيديوهات الغير مستخدمة',keys:[],custom:true},
{slug:'texts',title:'نصوص عامة',desc:'نصوص الأزرار وأوصاف الوصول (accessibility)',keys:['ui']}];
