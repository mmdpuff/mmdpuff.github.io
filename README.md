# Pocket Lab · Mohammad Mahdi Aghaei

A bilingual portfolio of Android, Kotlin Multiplatform and Flutter projects. Built with HTML, CSS and JavaScript. No build step, backend, package manager or external asset service is required.

## انتشار در گیت‌هاب

۱. اگر نسخهٔ تک‌فایلی را انتخاب کرده‌اید، همان فایل را با نام `index.html` در ریشهٔ مخزن قرار دهید. هیچ فایل دیگری لازم نیست.

۲. اگر از این بستهٔ قابل ویرایش استفاده می‌کنید، ابتدا فایل زیپ را استخراج کنید. فایل‌های `index.html`، `style.css` و `app.js` و پوشهٔ کامل `assets` را کنار هم در ریشهٔ مخزن قرار دهید. خود فایل زیپ را آپلود نکنید. اگر امکانش هست، فایل `.nojekyll` را هم اضافه کنید.

۳. برای آدرس اصلی حساب، مخزن عمومی `mmdpuff.github.io` را انتخاب کنید. اگر در آن مخزن سایت دیگری دارید از یک مخزن جدید مثل `portfolio` استفاده کنید تا سایت قبلی تغییر نکند.

۴. در گیت‌هاب از مسیر **Settings → Pages → Build and deployment**، گزینهٔ **Deploy from a branch** را انتخاب کنید. شاخه را روی `main` و پوشه را روی `/(root)` بگذارید و **Save** را بزنید. اگر نام شاخهٔ اصلی شما متفاوت است، همان شاخه‌ای را انتخاب کنید که فایل‌ها در آن قرار گرفته‌اند.

۵. پس از پایان انتشار، لینک سایت در صفحهٔ Pages نمایش داده می‌شود. در حالت مخزن شخصی آدرس سایت `https://mmdpuff.github.io/` است. در حالت مخزن `portfolio` آدرس `https://mmdpuff.github.io/portfolio/` خواهد بود.

## Files and editing

- `index.html` contains the home page, navigation, project links and contact details.
- `style.css` defines the typography, device controls, responsive layout, right-to-left rules and print styles.
- `app.js` starts with paired English and Persian project descriptions. The cards in the HTML supply the GitHub destinations. Keep each project's key consistent in both files.
- `assets/` contains the illustrated hardware, project graphics, texture, favicon and locally served font subsets. Keep the directory name and letter case unchanged.
- `assets/FONT-LICENSE.txt` contains the font copyright notices and SIL Open Font License.

Open `index.html` directly for a local preview. The separate files and the self-contained page are alternatives. Edits to one are not copied automatically to the other. The fonts include the characters used in this version. Replace the subsets if you add an unsupported script or character.

## Interaction

Select a project with the hardware keys, left/right arrow keys, or a horizontal swipe on the display. Activate the display or a project title to open its details. Close with Escape, the close control, or browser Back after opening a project. Links open directly on GitHub if the browser lacks native dialog support.

English is the default. The page remembers the selected language when storage is available. You can also link directly to `?lang=fa`, `?lang=en` or `?lang=fa#project-lumio`. No analytics or remote font requests are made. Contact uses the visitor's email app, Telegram or LinkedIn.

## GitHub Pages documentation

- [Creating a GitHub Pages site](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)
- [Configuring the publishing source](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
