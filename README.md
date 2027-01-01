<picture>
  <source media="(prefers-color-scheme: dark)" srcset="press/night.svg">
  <img src="press/day.svg" width="100%" alt="Saif Studio · مساحة عمل للطباعة والتصميم">
</picture>

<p dir="rtl"><strong>عاين نموذجًا ثم انتقل بين أدوات الطباعة الست في التبويب نفسه.</strong></p>

Inspect a sample sheet and switch between six tools in one workspace.

<p align="center">
  <a href="https://saif97o.github.io/Saif-Studio/"><img src="press/action.svg" width="360" alt="اختر مهمة · Choose a task"></a>
</p>

<p align="center"><code>HTML · CSS · JavaScript</code></p>

<div dir="rtl">

## اختيار الأداة

من حساب عدد الملصقات إلى إصدار الفاتورة، اختر إحدى المهام الست وشاهد نموذجها قبل فتح الأداة. يمكنك التنقّل بين الأدوات والرجوع إلى عملك في التبويب نفسه.

1. اختر المهمة وجرّب التكبير أو تدوير ورقة المعاينة. النموذج توضيحي ولا يغيّر إعدادات الطباعة.
2. اضغط على زر فتح الأداة لإضافة ملفاتك وضبط المقاسات والطباعة أو التصدير.
3. اضغط «الأدوات» للعودة. احفظ عملك قبل تحديث الصفحة أو إغلاقها. «فتح مستقل» يبدأ جلسة عرض جديدة.

</div>

![Arabic workspace with an imposed A4 sheet](preview.jpg)

## Six tools, one workspace

Select a task, inspect the sample sheet, then open the original tool. Use **Tools** to switch without unloading visited tools. Save before refreshing or leaving the tab. **Open separately** loads a fresh page and does not transfer unsaved edits.

| Tool | المهمة | Purpose |
| --- | --- | --- |
| [PrintLayout Pro](https://saif97o.github.io/PrintLayout-Pro/) | توزيع التصاميم | Place and number copies |
| [StickerSize](https://saif97o.github.io/sticker-size/) | حساب الملصقات | Compare layouts and export cut lines |
| [PrintMargin Pro](https://saif97o.github.io/PrintMargin-Pro/) | مسافة البادئة | Calculate centering offsets |
| [Warqa](https://saif97o.github.io/warqa/) | طباعة المستمسكات | Crop and print documents |
| [Invoice Studio](https://saif97o.github.io/Invoice-Studio/) | الفواتير | Prepare and save invoices |
| [Baynana](https://saif97o.github.io/Baynana/) | بطاقات بيننا | Design a two-city keepsake |

<p align="center"><img src="dark.jpg" width="74%" alt="English dark mode with sticker sheet"> <img src="mobile.jpg" width="22%" alt="Arabic mobile view"></p>

## Development

Serve this directory with <code>python -m http.server 8000</code> and open [localhost](http://localhost:8000/). Static HTML, CSS custom properties, vanilla JavaScript and SVG. No build step or external runtime packages. GitHub Pages serves the repository root.

The studio remembers language, theme and tool selection locally. Each original app controls its own data, interface language, print settings and exports. A network connection is needed to load each app. Samples are illustrative and are never passed to production tools.

Self-hosted [Alexandria](alexandria-LICENSE.txt) and [DM Sans](dm-sans-LICENSE.txt) fonts are covered by their respective SIL Open Font Licenses.

---

<p align="center"><sub>Designed &amp; Developed by Saif S. Seead &nbsp; · &nbsp; GitHub: @saifiv</sub></p>
