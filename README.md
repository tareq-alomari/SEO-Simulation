<!--
  ============================================================
  SEO Simulation — README
  Language: English / العربية
  ============================================================
  Meta: interactive search engine simulation, Google crawler
  visualization, SEO learning tool, educational web app
  ============================================================
-->

<div align="center">
  <img src="public/screenshot.png" alt="SEO Simulation Screenshot — محاكاة محركات البحث" width="720" />
</div>

<br />

<!-- Language Switcher / تبديل اللغة -->
<div align="center">
  <table>
    <tr>
      <td width="50%" align="center"><strong>🇺🇸 English</strong></td>
      <td width="50%" align="center"><a href="#arabic"><strong>🇸🇦 العربية</strong></a></td>
    </tr>
  </table>
</div>

<br />

<!-- ============================================================ -->
<!-- ENGLISH SECTION                                                  -->
<!-- ============================================================ -->
<div id="english">

<p align="center">
  <strong>Interactive Search Engine Simulation</strong><br />
  <em>Watch how Google crawls, indexes, and ranks websites — in real time.</em>
</p>

<p align="center">
  <a href="#en-features">Features</a> •
  <a href="#en-stages">9 Stages</a> •
  <a href="#en-quickstart">Quick Start</a> •
  <a href="#en-tech">Tech Stack</a> •
  <a href="#en-structure">Structure</a> •
  <a href="#en-arch">Architecture</a> •
  <a href="#en-seo">SEO</a> •
  <a href="#arabic">العربية</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwind-css" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-11-ff69b4?style=flat-square&logo=framer" alt="Framer Motion 11" />
  <img src="https://img.shields.io/badge/AR%2FEN-Bilingual-22c55e?style=flat-square" alt="Arabic / English" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="MIT License" />
  <img src="https://img.shields.io/badge/SEO-Educational-6366f1?style=flat-square" alt="SEO Educational" />
</p>

---

An interactive educational web application that visualizes how search engines like Google work — from publishing a website to appearing in search results. **9 auto-advancing stages** with real-time canvas animations, bilingual Arabic/English support, and full SEO controls. Built with Next.js 15, React 18, TypeScript, and Tailwind CSS 4.

---

<h2 id="en-features">✨ Features</h2>

| | Feature | Description |
|---|---------|-------------|
| 🕸️ | **9-Stage Simulation** | Auto-advances through Publish → Internet → Crawling → Graph → Indexing → Ranking → Search → Race → SERP |
| 🤖 | **Realistic Crawling** | robots.txt check, sitemap.xml discovery, HTTP status codes (200, 301, 404, 500), crawl budget, live crawl log with timestamps |
| 🔗 | **PageRank Flow** | Link graph with animated green "link juice" particles flowing along connected pages |
| 📊 | **Weighted Ranking** | 12 ranking factors with real weights, live `Score = Σ(factor × weight)` formula, animated score ring |
| 🔍 | **Google-Style SERP** | 10 results, Knowledge Panel (right sidebar), People Also Ask accordion, featured snippet, site links, star ratings, review counts |
| 🚀 | **Deployment Steps** | DNS Propagation → Web Server Configuration → SSL Certificate → CDN Distribution |
| ⌨️ | **Smart Search Bar** | Google-style rounded search bar, autocomplete dropdown, keyboard navigation, mic icon, suggestion chips |
| 🎛️ | **SEO Control Panel** | Toggle On-Page (title, meta, content quality), Off-Page (backlinks, authority), Technical (HTTPS, speed, sitemap, robots.txt) |
| 📈 | **Live Statistics** | 12 metric cards — pages crawled, pages indexed, errors, warnings, broken links, average speed, SEO score, ranking score, health score, organic traffic, CTR, impressions |
| 🌙 | **Dark/Light Mode** | Theme toggle with localStorage persistence, system preference detection |
| 🌐 | **AR/EN RTL Support** | Full Arabic translation with right-to-left layout, language toggle in navigation |
| ✨ | **Canvas Animations** | Landing page particle network, internet packet visualization, crawl graph with glow effects |
| 📱 | **Responsive Design** | Fluid grid, mobile-first layout, works on desktop, tablet, and phone |

---

<h2 id="en-stages">🗺️ 9 Stages</h2>

```
┌──────────┐    ┌──────────┐    ┌────────────┐    ┌──────────┐
│ Publish  │ →  │ Internet │ →  │  Crawling  │ →  │  Graph   │
│ 12 pages │    │ Network  │    │  Googlebot │    │ PageRank │
│ DNS→CDN  │    │ Packets  │    │ robots.txt │    │ Link     │
│ SSL→Live │    │ Travel   │    │ sitemap.xml│    │ Juice    │
└──────────┘    └──────────┘    └────────────┘    └──────────┘
     │               │                │                │
     ▼               ▼                ▼                ▼
┌──────────┐    ┌──────────┐    ┌────────────┐    ┌──────────┐
│ Indexing │ →  │ Ranking  │ →  │   Search   │ →  │   Race   │
│ Index DB │    │ 12 Fact. │    │   Query    │    │  Score   │
│ Inverted │    │ Weighted │    │  Google    │    │  Battle  │
│ Index    │    │ Score=95 │    │  Autocompl.│    │  Winner  │
└──────────┘    └──────────┘    └────────────┘    └──────────┘
     │               │                │                │
     ▼               ▼                ▼                ▼
                        ┌────────────┐
                        │    SERP    │
                        │   Google   │
                        │  Results   │
                        │  10 links  │
                        │ Knowledge  │
                        │  Panel     │
                        └────────────┘
```

---

<h2 id="en-quickstart">🚀 Quick Start</h2>

```bash
# Clone
git clone https://github.com/tareq-alomari/SEO-Simulation.git
cd SEO-Simulation

# Install
npm install

# Dev server
npm run dev
# → http://localhost:3000

# Production build
npm run build
npm start

# Deploy to Vercel
npx vercel --prod
```

---

<h2 id="en-tech">⚙️ Tech Stack</h2>

| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org) (App Router) | 15 | React framework, server components, routing |
| [React](https://react.dev) | 18 | UI components, hooks, context |
| [TypeScript](https://typescriptlang.org) | 5 | Static typing, interfaces |
| [Tailwind CSS](https://tailwindcss.com) | 4 | Utility-first CSS, dark mode |
| [Framer Motion](https://framer.com/motion) | 11 | Gesture-based animations, layout transitions |
| [Lucide React](https://lucide.dev) | — | Consistent icon set |
| [Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API) | — | Real-time network and graph rendering |

---

<h2 id="en-structure">📁 Project Structure</h2>

```
src/
├── app/                        # Pages (/, /simulation) + layout
├── components/
│   ├── landing/                # Hero, stages section, particle network
│   ├── simulation/             # 9 stage components + orchestrator
│   │   ├── StagePublish.tsx     # Deployment pipeline
│   │   ├── StageInternet.tsx    # Network packet visualization
│   │   ├── StageCrawling.tsx    # Googlebot crawl simulator
│   │   ├── StageGraph.tsx       # PageRank link graph
│   │   ├── StageIndexing.tsx    # Index database viewer
│   │   ├── StageRanking.tsx     # Weighted scoring engine
│   │   ├── StageSearchQuery.tsx # Google-style search UI
│   │   ├── StageRace.tsx        # Animated competition
│   │   └── StageSERP.tsx        # Realistic search results
│   ├── seo/                    # SEO control panel
│   ├── dashboard/              # Dashboard + statistics
│   └── providers/              # Theme + Language context
├── hooks/                      # useSimulation (state machine)
└── lib/                        # Types, data, utilities
```

---

<h2 id="en-arch">🏗️ Architecture</h2>

The application follows a **client-side single-page architecture** driven by a central React state machine:

- **`useSimulation`** hook manages all state: 9 stages, page crawling, index data, 12 ranking factors, search results, 12 statistics, SEO configuration. Each stage has realistic timing delays.
- **`SimulationContainer`** orchestrates the layout: stage animations, sidebar with SEO panel + dashboard + stats.
- **Stage components** are independent visualizers receiving typed props. Canvas animations use `requestAnimationFrame` with proper cleanup in `useEffect`.
- **Providers** wrap the app: `ThemeProvider` (dark/light via Tailwind `class` strategy + localStorage), `LanguageProvider` (100+ translation keys, RTL direction).

---

<h2 id="en-seo">🔍 SEO Best Practices</h2>

This project itself follows SEO best practices for web applications:

- Semantic HTML5 (`<nav>`, `<main>`, `<section>`, `<h1>`–`<h3>`)
- Structured data (JSON-LD `WebApplication` schema)
- Open Graph / Twitter Card meta tags
- Proper `title` and `meta description` per page
- `robots` meta tag, `canonical` URL
- Semantic heading hierarchy
- Accessible labels, `aria-` attributes
- Responsive design (mobile-first)
- Fast load times (static generation, minimal JS)

---

<h2 id="en-license">📄 License</h2>

MIT — feel free to use, modify, and distribute.

---

</div>

<!-- ============================================================ -->
<!-- ARABIC SECTION                                                 -->
<!-- ============================================================ -->
<div id="arabic" dir="rtl">

<p align="center">
  <strong>🇸🇦</strong>
</p>

<h1 align="center">محاكاة محركات البحث</h1>

<p align="center">
  <strong>تطبيق تفاعلي تعليمي يصور كيفية عمل محركات البحث مثل جوجل</strong><br />
  <em>شاهد كيف يزحف Googlebot ويفهرس ويُرتب مواقع الويب — مباشر وفي الوقت الحقيقي</em>
</p>

<p align="center">
  <a href="#ar-features">المميزات</a> •
  <a href="#ar-stages">9 مراحل</a> •
  <a href="#ar-quickstart">تشغيل سريع</a> •
  <a href="#ar-tech">التقنيات</a> •
  <a href="#ar-structure">هيكل المشروع</a> •
  <a href="#english">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/AR%2FEN-ثنائي_اللغة-22c55e?style=flat-square" alt="عربي / إنجليزي" />
</p>

---

تطبيق ويب تعليمي تفاعلي يصور آلية عمل محركات البحث مثل Google خطوة بخطوة — من نشر موقع إلى ظهوره في نتائج البحث. **9 مراحل تتقدم تلقائياً** مع رسوم متحركة مباشرة باستخدام Canvas، ودعم ثنائي اللغة (عربي/إنجليزي)، ولوحة تحكم كاملة لتحسين محركات البحث (SEO).

---

<h2 id="ar-features">✨ المميزات</h2>

| | الميزة | الوصف |
|---|--------|-------|
| 🕸️ | **9 مراحل تفاعلية** | تتقدم تلقائياً: النشر → الإنترنت → الزحف → الرسم البياني → الفهرسة → الترتيب → البحث → السباق → نتائج البحث |
| 🤖 | **زحف واقعي** | فحص robots.txt، اكتشاف sitemap.xml، رموز HTTP (200, 301, 404, 500)، ميزانية الزحف، سجل زحف مباشر |
| 🔗 | **تدفق PageRank** | رسم بياني للروابط مع جزيئات "عصير الروابط" تتدفق بين الصفحات |
| 📊 | **ترتيب موزون** | 12 عامل ترتيب بأوزان حقيقية، معادلة `النتيجة = Σ(العامل × الوزن)` مباشرة |
| 🔍 | **صفحة نتائج جوجل** | 10 نتائج، لوحة المعرفة (شريط جانبي)، قسم "الأشخاص يسألون أيضاً"، مقتطف مميز |
| 🚀 | **خطوات النشر** | نشر DNS → إعداد الخادم → شهادة SSL → توزيع CDN |
| ⌨️ | **شريط بحث ذكي** | تصميم جوجل، قائمة اقتراحات منسدلة، أيقونة مايك، اقتراحات سريعة |
| 🎛️ | **لوحة تحكم SEO** | تشغيل/إيقاف On-Page و Off-Page و Technical مع تحديث مباشر |
| 📈 | **إحصائيات مباشرة** | 12 بطاقة: الصفحات المزحوفة، المفهرسة، الأخطاء، التحذيرات، سرعة الموقع، نقاط SEO، نقاط الترتيب، الزوار، نسبة النقر، الظهور |
| 🌙 | **وضع ليلي/نهاري** | تبديل السمة مع حفظ التفضيل في localStorage |
| 🌐 | **دعم RTL** | ترجمة كاملة للعربية مع اتجاه من اليمين لليسار |
| ✨ | **رسوم Canvas** | خلفية شبكة تفاعلية، حزم إنترنت متحركة، رسم بياني متوهج |
| 📱 | **تصميم متجاوب** | يعمل على الحاسوب والجهاز اللوحي والجوال |

---

<h2 id="ar-stages">🗺️ المراحل الـ 9</h2>

```
┌──────────┐    ┌──────────┐    ┌────────────┐    ┌──────────┐
│  النشر   │ →  │ الإنترنت │ →  │   الزحف    │ →  │  الرسم   │
│ 12 صفحة  │    │  الشبكة  │    │  Googlebot │    │ PageRank │
│ DNS→CDN  │    │  الحزم   │    │ robots.txt │    │  الروابط │
│ SSL→مباشر│    │  السفر   │    │ sitemap.xml│    │  العصير  │
└──────────┘    └──────────┘    └────────────┘    └──────────┘
     │               │                │                │
     ▼               ▼                ▼                ▼
┌──────────┐    ┌──────────┐    ┌────────────┐    ┌──────────┐
│ الفهرسة  │ →  │  الترتيب │ →  │   البحث    │ →  │  السباق  │
│ قاعدة    │    │ 12 عامل  │    │   الاستعلام│    │  النقاط  │
│ الفهرس   │    │  موزون   │    │  جوجل      │    │  منافسة  │
│ مقلوب    │    │ النتيجة= │    │  إكمال تلق.│    │  الفائز  │
└──────────┘    └──────────┘    └────────────┘    └──────────┘
     │               │                │                │
     ▼               ▼                ▼                ▼
                       ┌────────────┐
                       │  نتائج     │
                       │  البحث     │
                       │  10 روابط  │
                       │  لوحة      │
                       │  المعرفة   │
                       └────────────┘
```

---

<h2 id="ar-quickstart">🚀 تشغيل سريع</h2>

```bash
# نسخ المستودع
git clone https://github.com/tareq-alomari/SEO-Simulation.git
cd SEO-Simulation

# تثبيت الاعتماديات
npm install

# تشغيل خادم التطوير
npm run dev
# → http://localhost:3000
```

---

<h2 id="ar-tech">⚙️ التقنيات المستخدمة</h2>

| التقنية | الإصدار | الغرض |
|---------|---------|-------|
| Next.js | 15 | إطار React، التوجيه |
| React | 18 | مكونات واجهة المستخدم |
| TypeScript | 5 | أمان الأنواع |
| Tailwind CSS | 4 | التنسيق والوضع المظلم |
| Framer Motion | 11 | الرسوم المتحركة |
| Lucide React | — | الأيقونات |
| Canvas API | — | الرسوم البيانية الحية |

---

<h2 id="ar-structure">📁 هيكل المشروع</h2>

```
src/
├── app/                        # الصفحات والتخطيط
├── components/
│   ├── landing/                # الصفحة الرئيسية
│   ├── simulation/             # 9 مراحل المحاكاة
│   │   ├── StagePublish.tsx     # خطوات النشر
│   │   ├── StageInternet.tsx    # رزم الإنترنت
│   │   ├── StageCrawling.tsx    # زحف Googlebot
│   │   ├── StageGraph.tsx       # رسم PageRank
│   │   ├── StageIndexing.tsx    # قاعدة الفهرسة
│   │   ├── StageRanking.tsx     # معادلة الترتيب
│   │   ├── StageSearchQuery.tsx # شريط البحث
│   │   ├── StageRace.tsx        # سباق الترتيب
│   │   └── StageSERP.tsx        # نتائج جوجل
│   ├── seo/                    # لوحة تحكم SEO
│   ├── dashboard/              # لوحة المعلومات
│   └── providers/              # مزودي السياق
├── hooks/                      # محرك المحاكاة
└── lib/                        # الأنواع والبيانات
```

---

<h2 id="ar-license">📄 الترخيص</h2>

MIT — يمكنك استخدامه وتعديله وتوزيعه بحرية.

<br />

---

<p align="center">
  <sub>بُني بواسطة <a href="https://github.com/tareq-alomari">tareq-alomari</a></sub>
  <br />
  <sub><a href="#english">⬆ English</a></sub>
</p>

</div>
