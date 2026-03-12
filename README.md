# Code Debug Helper 🐛

**أداة ذكية لتحليل وتصحيح الأكواد باستخدام الذكاء الاصطناعي**

تطبيق ويب حديث يساعد المبرمجين المبتدئين على فهم الأخطاء وتصحيحها من خلال تحليل ذكي وتوجيهات خطوة بخطوة.

## ✨ الميزات الرئيسية

### 🔍 تحليل الأكواد الذكي
- تحليل فوري للأكواد باستخدام OpenAI GPT
- تشخيص دقيق للأخطاء والمشاكل
- شرح مفصل للخطأ بلغة بسيطة للمبتدئين
- اقتراحات عملية لتصحيح الخطأ

### 💻 محرر الكود المتقدم
- دعم **50+ لغة برمجية** (Python, JavaScript, Java, C++, PHP, Ruby, وغيرها)
- تمييز الأخطاء مباشرة في المحرر
- واجهة سهلة الاستخدام مع CodeMirror

### 🎓 مكتبة تعليمية شاملة
- أمثلة على الأخطاء الشائعة
- تصنيف الأخطاء حسب النوع والصعوبة
- شروحات تفصيلية لكل خطأ
- نصائح عملية لتجنب الأخطاء

### 🚀 محاكاة التنفيذ
- محاكاة تنفيذ الكود بدون الحاجة لبيئة محلية
- عرض الناتج المتوقع والأخطاء

### 🎨 واجهة مستخدم عصرية
- تصميم استجابي وجميل
- دعم الوضع الليلي والنهاري
- تجربة مستخدم سلسة وسريعة

## 🛠️ التكنولوجيا المستخدمة

### الواجهة الأمامية
- **React 19** - مكتبة واجهات المستخدم
- **TypeScript** - لغة البرمجة الآمنة
- **Vite** - أداة البناء السريعة
- **TailwindCSS** - تصميم الواجهات
- **CodeMirror** - محرر الأكواد المتقدم
- **Recharts** - رسوم بيانية تفاعلية

### الواجهة الخلفية
- **Express.js** - خادم الويب
- **tRPC** - اتصالات آمنة من نوع TypeScript
- **Netlify Functions** - دوال بدون خادم
- **OpenAI API** - تحليل الأكواد بالذكاء الاصطناعي

### أدوات التطوير
- **TypeScript 5.9** - لغة محسّنة
- **Vitest** - اختبارات سريعة
- **Prettier** - تنسيق الكود
- **ESBuild** - تجميع سريع

## 📦 المتطلبات

- **Node.js** 18+ أو أعلى
- **pnpm** أو npm
- **OpenAI API Key** (اختياري - للتحليل المتقدم)

## 🚀 البدء السريع

### التثبيت المحلي

```bash
# استنساخ المشروع
git clone https://github.com/YOUR_USERNAME/code-debug-helper.git
cd code-debug-helper

# تثبيت التبعيات
pnpm install

# إعداد متغيرات البيئة
cp .env.example .env.local
# عدّل .env.local وأضف مفتاح OpenAI API الخاص بك
```

### التشغيل في بيئة التطوير

```bash
# تشغيل خادم التطوير
pnpm dev

# سيكون التطبيق متاحاً على http://localhost:3000
```

### البناء للإنتاج

```bash
# بناء التطبيق
pnpm build

# اختبار البناء محلياً
pnpm start
```

## 🌐 النشر على Netlify

للنشر على Netlify، اتبع الخطوات في [NETLIFY_DEPLOYMENT_INSTRUCTIONS.md](./NETLIFY_DEPLOYMENT_INSTRUCTIONS.md)

## 📚 الهيكل الأساسي للمشروع

```
code-debug-helper/
├── client/                    # الواجهة الأمامية
│   ├── src/
│   │   ├── components/       # مكونات React
│   │   ├── pages/            # الصفحات الرئيسية
│   │   ├── lib/              # مكتبات مساعدة
│   │   └── main.tsx          # نقطة الدخول
│   └── index.html            # ملف HTML الرئيسي
├── server/                    # الواجهة الخلفية
│   ├── _core/                # الأساسيات (auth, LLM, etc)
│   ├── routers.ts            # موجهات tRPC
│   └── db.ts                 # عمليات قاعدة البيانات
├── netlify/                   # دوال Netlify
│   └── functions/
│       └── api.ts            # معالج API الرئيسي
├── shared/                    # الكود المشترك
├── vite.config.ts            # إعدادات Vite
├── netlify.toml              # إعدادات Netlify
└── package.json              # التبعيات والسكريبتات
```

## 🔧 الأوامر المتاحة

```bash
# التطوير
pnpm dev              # تشغيل خادم التطوير

# البناء والإنتاج
pnpm build            # بناء للإنتاج
pnpm start            # تشغيل الإنتاج محلياً

# الجودة
pnpm check            # فحص TypeScript
pnpm format           # تنسيق الكود
pnpm test             # تشغيل الاختبارات

# قاعدة البيانات (اختياري)
pnpm db:push          # تحديث قاعدة البيانات
```

## 🔐 متغيرات البيئة

```env
# مطلوب للتحليل الذكي
OPENAI_API_KEY=sk-your-api-key-here

# اختياري - قاعدة البيانات
DATABASE_URL=mysql://user:password@localhost:3306/code_debug_helper

# اختياري - المصادقة
OAUTH_CLIENT_ID=your-client-id
OAUTH_CLIENT_SECRET=your-client-secret

# اختياري - الإعدادات
NODE_ENV=development
PORT=3000
LOG_LEVEL=debug
```

## 🧪 الاختبارات

```bash
# تشغيل جميع الاختبارات
pnpm test

# تشغيل اختبارات محددة
pnpm test code.test.ts

# مراقبة الاختبارات
pnpm test --watch
```

## 📖 الصفحات الرئيسية

### 🏠 الصفحة الرئيسية
- عرض ترحيبي
- روابط سريعة للميزات الرئيسية
- معلومات عن التطبيق

### ✏️ محرر الكود
- محرر متقدم مع تمييز الأخطاء
- زر تحليل الكود
- عرض النتائج والتوصيات

### 📚 المكتبة التعليمية
- تصفح أمثلة الأخطاء
- تصنيف حسب النوع والصعوبة
- شروحات تفصيلية

### 🎨 عرض المكونات
- معرض لجميع مكونات الواجهة
- أمثلة على الاستخدام

## 🤝 المساهمة

نرحب بالمساهمات! يرجى:

1. Fork المشروع
2. إنشاء فرع للميزة الجديدة (`git checkout -b feature/amazing-feature`)
3. Commit التغييرات (`git commit -m 'Add amazing feature'`)
4. Push إلى الفرع (`git push origin feature/amazing-feature`)
5. فتح Pull Request

## 📝 الترخيص

هذا المشروع مرخص تحت رخصة MIT - اطلع على ملف [LICENSE](LICENSE) للتفاصيل.

## 🙏 شكر وتقدير

شكر خاص لـ:
- **OpenAI** على GPT API
- **Netlify** على منصة النشر
- **React** و **TypeScript** communities

## 📞 التواصل والدعم

- 🐛 للإبلاغ عن الأخطاء: [Issues](https://github.com/YOUR_USERNAME/code-debug-helper/issues)
- 💡 للاقتراحات: [Discussions](https://github.com/YOUR_USERNAME/code-debug-helper/discussions)
- 📧 البريد الإلكتروني: support@example.com

## 🗺️ خريطة الطريق

- [ ] إضافة دعم لغات برمجية إضافية
- [ ] تحسين سرعة التحليل
- [ ] إضافة ميزة المشاركة
- [ ] تطبيق موبايل
- [ ] نظام الشارات والإنجازات
- [ ] مجتمع المستخدمين

---

**صُنع بـ ❤️ بواسطة فريق Manus**

آخر تحديث: مارس 2026
