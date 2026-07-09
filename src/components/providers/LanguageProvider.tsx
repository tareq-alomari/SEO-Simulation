'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  dir: 'ltr',
});

export function useLanguage() {
  return useContext(LanguageContext);
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.simulation': 'Simulation',
    'nav.theme': 'Toggle theme',
    'nav.lang': 'AR',

    // Hero
    'hero.learning': 'Interactive Learning Experience',
    'hero.title': 'How Search Engines',
    'hero.title2': 'Actually Work',
    'hero.desc': 'Watch every step of search engine crawling, indexing, and ranking come to life through interactive visualization.',
    'hero.start': 'Start Simulation',
    'hero.explore': 'Explore Stages',
    'hero.badge1': 'Crawling',
    'hero.badge2': 'Indexing',
    'hero.badge3': 'Ranking',
    'hero.badge4': 'SERP',
    'hero.badge5': 'SEO',
    'hero.badge6': 'Analytics',

    // Stages Section
    'stages.title': 'The Journey of a Search',
    'stages.desc': 'From publishing a website to appearing in search results — every step visualized',
    'stages.publish': 'Publish Website',
    'stages.publish.desc': 'Create and publish your website to the internet',
    'stages.internet': 'Internet Network',
    'stages.internet.desc': 'Data travels across the global network infrastructure',
    'stages.crawling': 'Googlebot Crawling',
    'stages.crawling.desc': 'Googlebot discovers and crawls your web pages',
    'stages.graph': 'Crawl Graph',
    'stages.graph.desc': 'Visual representation of the crawling process',
    'stages.indexing': 'Indexing',
    'stages.indexing.desc': 'Pages are stored in Google\'s massive index',
    'stages.ranking': 'Ranking Algorithm',
    'stages.ranking.desc': 'AI analyzes hundreds of ranking factors',
    'stages.search': 'Search Query',
    'stages.search.desc': 'User searches and Google finds matching results',
    'stages.race': 'Ranking Race',
    'stages.race.desc': 'Pages compete for the top positions',
    'stages.serp': 'SERP Display',
    'stages.serp.desc': 'Rich search results with snippets and features',

    // Simulation
    'sim.title': 'Search Engine',
    'sim.title2': 'Simulation',
    'sim.desc': 'Watch the entire journey of a webpage from publishing to appearing in search results',
    'sim.start': 'Start Full Simulation',
    'sim.auto': 'The entire 9-stage journey runs automatically',

    // Stage indicator labels
    'step.publish': 'Publish',
    'step.internet': 'Internet',
    'step.crawling': 'Crawling',
    'step.graph': 'Graph',
    'step.indexing': 'Indexing',
    'step.ranking': 'Ranking',
    'step.search': 'Search',
    'step.race': 'Race',
    'step.serp': 'SERP',

    // Stage 1: Publish
    'publish.badge': 'Stage 1: Publish Website',
    'publish.title': 'Your Website',
    'publish.ready': 'Ready to Publish',
    'publish.publishing': 'Publishing to the Internet...',

    // Stage 2: Internet
    'internet.badge': 'Stage 2: Internet Network',
    'internet.title': 'Traveling Across the Internet',
    'internet.desc': 'Data packets traveling through 35 network nodes',

    // Stage 3: Crawling
    'crawling.badge': 'Stage 3: Googlebot Crawling',
    'crawling.title': 'Googlebot is Crawling Your Site',
    'crawling.discovered': 'Pages Discovered',
    'crawling.html': 'HTML',
    'crawling.css': 'CSS',
    'crawling.js': 'JavaScript',
    'crawling.images': 'Images',
    'crawling.links': 'Links',
    'crawling.schema': 'Schema',

    // Stage 4: Graph
    'graph.badge': 'Stage 4: Crawl Graph',
    'graph.title': 'Website Structure Visualization',
    'graph.not': 'Not crawled',
    'graph.crawling': 'Crawling',
    'graph.done': 'Completed',

    // Stage 5: Indexing
    'indexing.badge': 'Stage 5: Indexing',
    'indexing.title': 'Google Index',
    'indexing.db': 'Index Database',
    'indexing.progress': 'Indexing Progress',
    'indexing.pages': 'Pages Indexed',
    'indexing.success': 'Indexed Successfully — All {n} pages stored in Google Index',

    // Stage 6: Ranking
    'ranking.badge': 'Stage 6: Ranking Algorithm',
    'ranking.title': 'AI-Powered Ranking Analysis',
    'ranking.excellent': 'Excellent ranking potential detected',
    'ranking.good': 'Good ranking potential detected',
    'ranking.needs': 'Needs improvement',
    'ranking.analyzing': 'Analyzing thousands of competing pages...',
    'ranking.factors': 'Ranking Factors',
    'ranking.final': 'Final Score',
    'ranking.outof': 'out of 100',
    'ranking.poor': 'Poor',
    'ranking.average': 'Average',
    'ranking.exc': 'Excellent',
    'ranking.factor.contentQuality': 'Content Quality',
    'ranking.factor.keywordRelevance': 'Keyword Relevance',
    'ranking.factor.backlinks': 'Backlinks',
    'ranking.factor.pageSpeed': 'Page Speed',
    'ranking.factor.userExperience': 'User Experience',
    'ranking.factor.freshness': 'Freshness',
    'ranking.factor.domainAuthority': 'Domain Authority',
    'ranking.factor.https': 'HTTPS',
    'ranking.factor.coreWebVitals': 'Core Web Vitals',
    'ranking.factor.spamScore': 'Spam Score (inverted)',
    'ranking.factor.structuredData': 'Structured Data',
    'ranking.factor.searchIntentMatching': 'Search Intent',

    // Stage 7: Search
    'search.badge': 'Stage 7: Search Query',
    'search.title': 'What are you looking for?',
    'search.hint': 'Type a query or wait — auto-searching will happen shortly',
    'search.placeholder': 'Search...',
    'search.button': 'Search',
    'search.searching': 'Searching across billions of pages in the index...',
    'search.suggestion1': 'Best Python Course',
    'search.suggestion2': 'Learn Django',
    'search.suggestion3': 'Web Development',
    'search.suggestion4': 'SEO Tips',

    // Stage 8: Race
    'race.badge': 'Stage 8: Ranking Race',
    'race.title': 'Pages Competing for Top Positions',

    // Stage 9: SERP
    'serp.badge': 'Stage 9: Search Results Page',
    'serp.featured': 'Featured Snippet',
    'serp.rich': 'Rich snippet',
    'serp.images': 'Has images',
    'serp.videos': 'Has videos',
    'serp.faq': 'FAQ available',

    // SEO Panel
    'seo.title': 'SEO Panel',
    'seo.on': 'SEO On',
    'seo.off': 'SEO Off',
    'seo.onpage': 'On-Page SEO',
    'seo.offpage': 'Off-Page SEO',
    'seo.technical': 'Technical SEO',
    'seo.titleTag': 'Title Tag',
    'seo.metaDesc': 'Meta Description',
    'seo.h1': 'H1 Heading',
    'seo.keywords': 'Target Keywords',
    'seo.internalLinks': 'Internal Links',
    'seo.altText': 'Image Alt Text',
    'seo.contentQuality': 'Content Quality',
    'seo.schema': 'Schema Markup',
    'seo.backlinks': 'Backlinks Count',
    'seo.social': 'Social Signals',
    'seo.mentions': 'Brand Mentions',
    'seo.authority': 'Domain Authority',
    'seo.https': 'HTTPS',
    'seo.speed': 'Speed Score',
    'seo.responsive': 'Responsive Design',
    'seo.sitemap': 'Sitemap.xml',
    'seo.robots': 'Robots.txt',
    'seo.canonical': 'Canonical URL',
    'seo.structuredData': 'Structured Data',

    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.restart': 'Restart',
    'dash.pageCount': 'Page Count',
    'dash.siteSpeed': 'Site Speed',
    'dash.contentQuality': 'Content Quality',
    'dash.internalLinks': 'Internal Links',
    'dash.backlinks': 'Backlinks',
    'dash.sitemap': 'Sitemap',
    'dash.robots': 'Robots.txt',
    'dash.https': 'HTTPS',
    'dash.structuredData': 'Structured Data',
    'dash.images': 'Images',
    'dash.videos': 'Videos',
    'dash.faq': 'FAQ',

    // Stats
    'stats.title': 'Live Statistics',
    'stat.pagesCrawled': 'Pages Crawled',
    'stat.pagesIndexed': 'Pages Indexed',
    'stat.errors': 'Errors',
    'stat.warnings': 'Warnings',
    'stat.brokenLinks': 'Broken Links',
    'stat.avgSpeed': 'Avg Speed',
    'stat.seoScore': 'SEO Score',
    'stat.rankingScore': 'Ranking Score',
    'stat.healthScore': 'Health Score',
    'stat.traffic': 'Organic Traffic',
    'stat.ctr': 'CTR',
    'stat.impressions': 'Impressions',

    // Yes/No
    'yes': 'Yes',
    'no': 'No',
  },

  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.simulation': 'المحاكاة',
    'nav.theme': 'تغيير السمة',
    'nav.lang': 'EN',

    // Hero
    'hero.learning': 'تجربة تعليمية تفاعلية',
    'hero.title': 'كيف تعمل محركات',
    'hero.title2': 'البحث فعلياً',
    'hero.desc': 'شاهد كل خطوة من خطوات الزحف والفهرسة والترتيب في محركات البحث من خلال محاكاة تفاعلية.',
    'hero.start': 'ابدأ المحاكاة',
    'hero.explore': 'استكشف المراحل',
    'hero.badge1': 'الزحف',
    'hero.badge2': 'الفهرسة',
    'hero.badge3': 'الترتيب',
    'hero.badge4': 'نتائج البحث',
    'hero.badge5': 'سيو',
    'hero.badge6': 'تحليلات',

    // Stages Section
    'stages.title': 'رحلة البحث',
    'stages.desc': 'من نشر موقع إلى الظهور في نتائج البحث — كل خطوة مرئية',
    'stages.publish': 'نشر الموقع',
    'stages.publish.desc': 'أنشئ وانشر موقعك على الإنترنت',
    'stages.internet': 'شبكة الإنترنت',
    'stages.internet.desc': 'تنتقل البيانات عبر شبكة الإنترنت العالمية',
    'stages.crawling': 'زحف Googlebot',
    'stages.crawling.desc': 'يكتشف Googlebot صفحات الويب ويزحف إليها',
    'stages.graph': 'رسم الزحف البياني',
    'stages.graph.desc': 'تمثيل مرئي لعملية الزحف',
    'stages.indexing': 'الفهرسة',
    'stages.indexing.desc': 'تُخزَّن الصفحات في فهرس Google الضخم',
    'stages.ranking': 'خوارزمية الترتيب',
    'stages.ranking.desc': 'يحلل الذكاء الاصطناعي مئات عوامل الترتيب',
    'stages.search': 'استعلام البحث',
    'stages.search.desc': 'يبحث المستخدم ويجد Google النتائج المطابقة',
    'stages.race': 'سباق الترتيب',
    'stages.race.desc': 'تتنافس الصفحات على المراكز الأولى',
    'stages.serp': 'عرض النتائج',
    'stages.serp.desc': 'نتائج بحث غنية بالمقتطفات والميزات',

    // Simulation
    'sim.title': 'محاكاة محرك',
    'sim.title2': 'البحث',
    'sim.desc': 'شاهد الرحلة الكاملة لصفحة ويب من النشر إلى الظهور في نتائج البحث',
    'sim.start': 'ابدأ المحاكاة الكاملة',
    'sim.auto': 'جميع المراحل الـ 9 تعمل تلقائياً',

    // Stage indicator labels
    'step.publish': 'نشر',
    'step.internet': 'إنترنت',
    'step.crawling': 'زحف',
    'step.graph': 'رسم',
    'step.indexing': 'فهرسة',
    'step.ranking': 'ترتيب',
    'step.search': 'بحث',
    'step.race': 'سباق',
    'step.serp': 'نتائج',

    // Stage 1: Publish
    'publish.badge': 'المرحلة 1: نشر الموقع',
    'publish.title': 'موقعك الإلكتروني',
    'publish.ready': 'جاهز للنشر',
    'publish.publishing': 'جاري النشر إلى الإنترنت...',

    // Stage 2: Internet
    'internet.badge': 'المرحلة 2: شبكة الإنترنت',
    'internet.title': 'السفر عبر الإنترنت',
    'internet.desc': 'حزم البيانات تتنقل عبر 35 عقدة شبكة',

    // Stage 3: Crawling
    'crawling.badge': 'المرحلة 3: زحف Googlebot',
    'crawling.title': 'Googlebot يزحف إلى موقعك',
    'crawling.discovered': 'الصفحات المكتشفة',
    'crawling.html': 'HTML',
    'crawling.css': 'CSS',
    'crawling.js': 'JavaScript',
    'crawling.images': 'صور',
    'crawling.links': 'روابط',
    'crawling.schema': 'بيانات منظمة',

    // Stage 4: Graph
    'graph.badge': 'المرحلة 4: رسم الزحف البياني',
    'graph.title': 'تصور هيكل الموقع',
    'graph.not': 'لم يُزر',
    'graph.crawling': 'قيد الزحف',
    'graph.done': 'مكتمل',

    // Stage 5: Indexing
    'indexing.badge': 'المرحلة 5: الفهرسة',
    'indexing.title': 'فهرس Google',
    'indexing.db': 'قاعدة بيانات الفهرس',
    'indexing.progress': 'تقدم الفهرسة',
    'indexing.pages': 'الصفحات المفهرسة',
    'indexing.success': 'تمت الفهرسة بنجاح — جميع الصفحات {n} مخزنة في فهرس Google',

    // Stage 6: Ranking
    'ranking.badge': 'المرحلة 6: خوارزمية الترتيب',
    'ranking.title': 'تحليل الترتيب بالذكاء الاصطناعي',
    'ranking.excellent': 'تم اكتشاف إمكانات ترتيب ممتازة',
    'ranking.good': 'تم اكتشاف إمكانات ترتيب جيدة',
    'ranking.needs': 'يحتاج تحسيناً',
    'ranking.analyzing': 'جاري تحليل آلاف الصفحات المنافسة...',
    'ranking.factors': 'عوامل الترتيب',
    'ranking.final': 'النتيجة النهائية',
    'ranking.outof': 'من 100',
    'ranking.poor': 'ضعيف',
    'ranking.average': 'متوسط',
    'ranking.exc': 'ممتاز',
    'ranking.factor.contentQuality': 'جودة المحتوى',
    'ranking.factor.keywordRelevance': 'ملاءمة الكلمات المفتاحية',
    'ranking.factor.backlinks': 'الروابط الخلفية',
    'ranking.factor.pageSpeed': 'سرعة الصفحة',
    'ranking.factor.userExperience': 'تجربة المستخدم',
    'ranking.factor.freshness': 'الحداثة',
    'ranking.factor.domainAuthority': 'سلطة النطاق',
    'ranking.factor.https': 'HTTPS',
    'ranking.factor.coreWebVitals': 'المقاييس الأساسية',
    'ranking.factor.spamScore': 'نسبة السبام (مقلوب)',
    'ranking.factor.structuredData': 'البيانات المنظمة',
    'ranking.factor.searchIntentMatching': 'مطابقة نية البحث',

    // Stage 7: Search
    'search.badge': 'المرحلة 7: استعلام البحث',
    'search.title': 'ما الذي تبحث عنه؟',
    'search.hint': 'اكتب استعلاماً أو انتظر — سيتم البحث تلقائياً قريباً',
    'search.placeholder': 'ابحث...',
    'search.button': 'بحث',
    'search.searching': 'جاري البحث في مليارات الصفحات في الفهرس...',
    'search.suggestion1': 'أفضل دورة بايثون',
    'search.suggestion2': 'تعلم Django',
    'search.suggestion3': 'تطوير الويب',
    'search.suggestion4': 'نصائح SEO',

    // Stage 8: Race
    'race.badge': 'المرحلة 8: سباق الترتيب',
    'race.title': 'الصفحات تتنافس على المراكز الأولى',

    // Stage 9: SERP
    'serp.badge': 'المرحلة 9: صفحة نتائج البحث',
    'serp.featured': 'مقتطف مميز',
    'serp.rich': 'مقتطف غني',
    'serp.images': 'صور',
    'serp.videos': 'فيديو',
    'serp.faq': 'أسئلة شائعة',

    // SEO Panel
    'seo.title': 'لوحة SEO',
    'seo.on': 'SEO مفعل',
    'seo.off': 'SEO معطل',
    'seo.onpage': 'SEO داخل الصفحة',
    'seo.offpage': 'SEO خارج الصفحة',
    'seo.technical': 'SEO تقني',
    'seo.titleTag': 'الوسم العنواني',
    'seo.metaDesc': 'الوصف التعريفي',
    'seo.h1': 'عنوان H1',
    'seo.keywords': 'الكلمات المفتاحية',
    'seo.internalLinks': 'الروابط الداخلية',
    'seo.altText': 'نص بديل للصور',
    'seo.contentQuality': 'جودة المحتوى',
    'seo.schema': 'بيانات Schema',
    'seo.backlinks': 'عدد الروابط الخلفية',
    'seo.social': 'إشارات التواصل',
    'seo.mentions': 'الإشارات للعلامة',
    'seo.authority': 'سلطة النطاق',
    'seo.https': 'HTTPS',
    'seo.speed': 'درجة السرعة',
    'seo.responsive': 'تصميم متجاوب',
    'seo.sitemap': 'خريطة الموقع',
    'seo.robots': 'Robots.txt',
    'seo.canonical': 'الرابط الأساسي',
    'seo.structuredData': 'البيانات المنظمة',

    // Dashboard
    'dashboard.title': 'لوحة التحكم',
    'dashboard.restart': 'إعادة',
    'dash.pageCount': 'عدد الصفحات',
    'dash.siteSpeed': 'سرعة الموقع',
    'dash.contentQuality': 'جودة المحتوى',
    'dash.internalLinks': 'الروابط الداخلية',
    'dash.backlinks': 'الروابط الخلفية',
    'dash.sitemap': 'خريطة الموقع',
    'dash.robots': 'Robots.txt',
    'dash.https': 'HTTPS',
    'dash.structuredData': 'البيانات المنظمة',
    'dash.images': 'الصور',
    'dash.videos': 'الفيديو',
    'dash.faq': 'الأسئلة الشائعة',

    // Stats
    'stats.title': 'إحصائيات حية',
    'stat.pagesCrawled': 'صفحات تم زحفها',
    'stat.pagesIndexed': 'صفحات مفهرسة',
    'stat.errors': 'أخطاء',
    'stat.warnings': 'تحذيرات',
    'stat.brokenLinks': 'روابط معطلة',
    'stat.avgSpeed': 'متوسط السرعة',
    'stat.seoScore': 'درجة SEO',
    'stat.rankingScore': 'درجة الترتيب',
    'stat.healthScore': 'درجة الصحة',
    'stat.traffic': 'الزيارة العضوية',
    'stat.ctr': 'نسبة النقر',
    'stat.impressions': 'مرات الظهور',

    // Yes/No
    'yes': 'نعم',
    'no': 'لا',
  },
};

export function useTranslation() {
  const { lang } = useLanguage();
  return {
    t: (key: string, params?: Record<string, string | number>) => {
      let text = translations[lang]?.[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          text = text.replace(`{${k}}`, String(v));
        });
      }
      return text;
    },
    lang,
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}
