/* Each pair contains the English and Persian versions of the same text.
   Project links live on the corresponding cards in index.html. */
(() => {
  'use strict';
  const projects = {
    kotlib: {
      name: 'Kotlib', art: 'kotlib',
      type: ['Open source · In development', 'متن‌باز · در حال توسعه'],
      summary: [
        'A library explorer for Kotlin developers. Kotlib brings installation steps, examples and alternatives together so a developer can compare libraries in one place.',
        'کات‌لیب برای پیدا کردن و مقایسهٔ کتابخانه‌های کاتلین طراحی شده. راهنمای نصب، مثال‌ها و گزینه‌های جایگزین هر کتابخانه در یک جا قرار می‌گیرن.'
      ],
      role: [
        'I set up the initial multiplatform project, implemented the Android app icon and animated splash screen, and built the typography system for Persian, English and code. I work with the team through issues and pull requests.',
        'ساختار اولیهٔ پروژهٔ چندپلتفرمی رو راه‌اندازی کردم، آیکون و انیمیشن شروع اندروید رو پیاده کردم و سیستم تایپوگرافی فارسی، انگلیسی و کد رو ساختم. تغییرات رو با تیم از طریق ایشو و پول ریکوئست پیش می‌بریم.'
      ],
      notes: [
        'The shared theme switches between Inter and Vazirmatn. Persian text uses zero letter spacing to keep its letters connected. Separate JetBrains Mono styles let code samples stay consistent across both languages.',
        'تم مشترک با تغییر زبان بین فونت‌های اینتر و وزیرمتن جابه‌جا می‌شه. برای حفظ پیوستگی حروف فارسی فاصلهٔ اضافه بین حروف رو حذف کردم. کدها هم در هر دو زبان با استایل‌های جداگانهٔ JetBrains Mono نمایش داده می‌شن.'
      ],
      tools: 'Kotlin Multiplatform · Compose Multiplatform · Material 3 · Ktor',
      refs: [[16,'Typography','تایپوگرافی'],[7,'Splash screen','صفحهٔ شروع'],[5,'App icon','آیکون اپ']]
    },
    lumio: {
      name: 'LUMIO', art: 'lumio',
      type: ['Native Android · Hardware', 'اندروید بومی · سخت‌افزار'],
      summary: [
        'An Android remote for the onboard LED of an ESP32. LUMIO can find the board, establish a Bluetooth Low Energy connection and turn the light on or off.',
        'لومیو کنترل چراغ روی برد ESP32 رو به گوشی اندرویدی میاره. اپ برد رو پیدا می‌کنه، از طریق بلوتوث کم‌مصرف وصل می‌شه و چراغ رو روشن و خاموش می‌کنه.'
      ],
      role: [
        'I built the Compose interface, Bluetooth permission flow, device scan and GATT controls. I also made an interactive color wheel with a live RGB and HEX readout.',
        'رابط کامپوز، گرفتن مجوزهای بلوتوث، اسکن دستگاه و کنترل GATT رو پیاده کردم. چرخهٔ رنگ تعاملی هم ساختم که مقادیر RGB و HEX رو لحظه‌ای نمایش می‌ده.'
      ],
      notes: [
        'The color wheel uses the angle of a touch or drag relative to its center to calculate the hue. The current hardware protocol handles on and off commands. The color preview runs locally in the app.',
        'برای محاسبهٔ رنگ، زاویهٔ لمس یا کشیدن انگشت نسبت به مرکز دایره رو اندازه می‌گیرم. در نسخهٔ فعلی فقط فرمان روشن و خاموش به برد فرستاده می‌شه. انتخاب رنگ داخل خود اپ پیش‌نمایش داده می‌شه.'
      ],
      tools: 'Kotlin · Jetpack Compose · Canvas · BLE · GATT · ESP32'
    },
    course: {
      name: 'Online Course', art: 'course',
      type: ['Flutter · Education', 'فلاتر · آموزش'],
      summary: [
        'A Persian learning app where students can browse lessons, play course media, follow announcements and keep track of their courses. Administrators can manage course content and news.',
        'یک اپ آموزش آنلاین فارسی برای مرور درس‌ها، پخش محتوای دوره، پیگیری اطلاعیه‌ها و دسترسی به دوره‌های شخصی. مدیرها هم می‌تونن دوره‌ها و خبرها رو مدیریت کنن.'
      ],
      role: [
        'I designed the interface and built the entire Flutter front end, from sign-in and the course catalog to media playback and the admin panel. My teammate developed the Django back end.',
        'طراحی رابط و تمام فرانت‌اند فلاتر رو از ورود و فهرست دوره‌ها تا پخش محتوا و پنل مدیریت انجام دادم. همکارم بک‌اند رو با جنگو توسعه داد.'
      ],
      notes: [
        'GetX controllers connect the screens to the REST API. The course detail response supplies lesson sections and comments, while the home controller handles student and administrator roles. GetStorage keeps session and catalog data locally.',
        'کنترلرهای GetX صفحه‌ها رو به API متصل می‌کنن. پاسخ جزئیات دوره شامل فصل‌ها و دیدگاه‌هاست. کنترلر صفحهٔ اصلی نقش کاربر و مدیر رو مدیریت می‌کنه و اطلاعات نشست و فهرست دوره‌ها با GetStorage روی گوشی نگه داشته می‌شن.'
      ],
      tools: 'Flutter · Dart · GetX · REST · GetStorage · RTL'
    },
    data: {
      name: 'Kotlib Data',
      type: ['Open source · Data', 'متن‌باز · داده'],
      summary: [
        'A bilingual catalog that serves library metadata, installation instructions and examples to Kotlib through a read-only JSON API.',
        'یک کاتالوگ دوزبانه که مشخصات، راهنمای نصب و مثال‌های کتابخانه‌ها رو از طریق یک API فقط‌خواندنی در اختیار کات‌لیب می‌ذاره.'
      ],
      role: [
        'I added library entries, updated the schemas and worked on the version metadata that lets the app check for updates at launch.',
        'اطلاعات کتابخانه‌ها رو اضافه کردم، ساختار اعتبارسنجی داده‌ها رو تغییر دادم و روی مشخصات نسخه برای بررسی به‌روزرسانی موقع اجرای اپ کار کردم.'
      ],
      notes: [
        'Python scripts turn the source files into a compact catalog and individual detail pages. Automated checks validate the generated files before GitHub Pages serves them. The app can request the manifest first to discover what has changed.',
        'اسکریپت‌های پایتون از فایل‌های اولیه یک فهرست سبک و برای هر کتابخانه یک فایل جزئیات می‌سازن. خروجی پیش از انتشار در گیت‌هاب پیجز به‌صورت خودکار بررسی می‌شه. اپ هم می‌تونه اول فهرست تغییرات رو از فایل مانیفست بخونه.'
      ],
      tools: 'Python · JSON Schema · GitHub Actions · GitHub Pages'
    },
    pixel: {
      name: 'PixelLink',
      type: ['Embedded systems · Bluetooth', 'سیستم‌های نهفته · بلوتوث'],
      summary: [
        'A MicroPython project for sending text to an OLED display connected to an ESP32. The sender chooses where the message appears on the 128 × 64 screen.',
        'پروژه‌ای با میکروپایتون برای فرستادن متن به نمایشگر OLED متصل به ESP32. فرستنده می‌تونه جای متن رو روی صفحهٔ ۱۲۸ در ۶۴ پیکسلی تعیین کنه.'
      ],
      role: [
        'I implemented the Bluetooth service, packet validation and text alignment, then worked on making the display data smaller to transmit.',
        'سرویس بلوتوث، اعتبارسنجی بسته‌های داده و تراز متن رو پیاده کردم. بعد روی کاهش حجم داده‌های نمایشگر برای انتقال بی‌سیم کار کردم.'
      ],
      notes: [
        'A full monochrome frame is 1,024 bytes. The encoder counts repeated byte values and compares the compressed result to the original. It keeps the shorter version and records the format in a one-byte header.',
        'هر فریم تک‌رنگ ۱۰۲۴ بایته. کدگذار تعداد بایت‌های تکراری رو می‌شمره، خروجی فشرده رو با دادهٔ خام مقایسه می‌کنه و حالت کوچک‌تر رو همراه با یک بایت برای مشخص کردن نوع داده نگه می‌داره.'
      ],
      tools: 'MicroPython · ESP32 · BLE · SSD1306 · RLE · asyncio'
    },
    penny: {
      name: 'Pennyflow',
      type: ['Android · Prototype', 'اندروید · نمونهٔ اولیه'],
      summary: [
        'An early personal finance prototype for exploring account setup, navigation and local storage in a native Android app.',
        'نمونهٔ اولیهٔ یک اپ مالی شخصی برای بررسی راه‌اندازی حساب، مسیریابی و ذخیره‌سازی محلی در اندروید.'
      ],
      role: [
        'I built the setup screen and theme, defined navigation destinations, and put the first Room data model and repository in place.',
        'صفحهٔ راه‌اندازی و تم رو ساختم، مسیرهای برنامه رو تعریف کردم و مدل اولیهٔ داده و لایهٔ ریپازیتوری رو برای Room پیاده کردم.'
      ],
      notes: [
        'The prototype uses serializable navigation destinations. A Room query exposes changes through Flow, and a ViewModel handles writes through the repository. The home and activity screens are still in development.',
        'مسیرها با کلاس‌های قابل‌سریال‌سازی تعریف شدن. کوئری Room تغییرات رو از طریق Flow می‌فرسته و ویومدل نوشتن داده رو به ریپازیتوری می‌سپاره. صفحه‌های اصلی و فعالیت هنوز در حال توسعه هستن.'
      ],
      tools: 'Jetpack Compose · Room · Flow · ViewModel · Navigation Compose'
    },
    miras: {
      name: 'Miras',
      type: ['Web app · Publishing', 'وب‌اپ · تولید محتوا'],
      summary: [
        'A mobile-friendly tool that turns a shop’s daily price list into ready-to-share Persian story images.',
        'یک ابزار تحت وب برای تبدیل فهرست قیمت روز فروشگاه به تصویرهای فارسی آمادهٔ انتشار در استوری.'
      ],
      role: [
        'I built the editor and image export flow for three layouts covering meat, poultry and special offers. Lists can be saved on the device and reused the next day.',
        'ویرایشگر و خروجی تصویر رو برای سه قالب گوشت، مرغ و تخفیف‌ها ساختم. فهرست‌ها روی دستگاه ذخیره می‌شن تا روز بعد دوباره قابل استفاده باشن.'
      ],
      notes: [
        'The renderer fits right-to-left labels and Persian numerals onto each template. It splits long lists across pages and exports the results as PNG or JPEG files in the browser.',
        'موتور رسم، متن راست‌به‌چپ و اعداد فارسی رو با فضای هر قالب هماهنگ می‌کنه. فهرست‌های بلند بین چند صفحه تقسیم می‌شن و مرورگر از نتیجه خروجی PNG یا JPEG می‌گیره.'
      ],
      tools: 'JavaScript · Canvas · PWA · Service Worker · LocalStorage'
    }
  };

  const root = document.documentElement;
  const one = (selector) => document.querySelector(selector);
  const all = (selector) => Array.from(document.querySelectorAll(selector));
  const fa = () => root.lang === 'fa';
  const localized = pair => pair[fa() ? 1 : 0];
  const instrument = one('.instrument');
  const keys = all('[data-key]');
  const previews = all('.preview');
  const gallery = all('.pick, .index-list a');
  const projectKeys = gallery.map(a => a.dataset.case);
  const sources = new Map(gallery.map(a => [a.dataset.case, a.href]));
  const dialog = one('#case-view');
  const canOpenSheet = typeof dialog.showModal === 'function';
  const menu = one('.menu');
  const nav = one('.navigation');
  let activeSheet = null;
  let lastSource = null;
  let copyTimer;

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => {
    const open = !nav.classList.contains('open');
    setMenu(open);
    if (open) one('#navigation a').focus({preventScroll:true});
  });
  document.addEventListener('click', e => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  document.addEventListener('focusin', e => {
    if (!menu.contains(e.target) && !nav.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setMenu(false);
      menu.focus();
    }
  });

  function applyLanguage(language, remember) {
    root.lang = language;
    root.dir = fa() ? 'rtl' : 'ltr';
    document.title = localized(['Mohammad Mahdi Aghaei — Android & Cross-Platform Developer', 'محمدمهدی آقائی — توسعه‌دهندهٔ اندروید و اپلیکیشن‌های چندپلتفرمی']);
    all('[data-lang]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.lang === language)));
    all('[data-label]').forEach(element => element.setAttribute('aria-label',localized(element.dataset.label.split('|'))));
    one('#copy-status').textContent = '';
    if (activeSheet) fillSheet(activeSheet);
    if (remember) {
      try { localStorage.setItem('pocket-lab-language', language) } catch {}
      try {
        const url = new URL(location.href);
        url.searchParams.set('lang', language);
        history.replaceState(history.state,'',url.href);
      } catch {}
    }
  }
  all('[data-lang]').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang, true)));
  applyLanguage(root.lang, false);

  function choose(id) {
    if (!keys.some(k => k.dataset.key === id) || instrument.dataset.active === id) return;
    instrument.dataset.active = id;
    keys.forEach(k => k.setAttribute('aria-pressed',String(k.dataset.key === id)));
    one('.display').classList.add('changed');
    previews.forEach(p => { p.hidden = p.dataset.case !== id });
  }
  function cycle(step,focus) {
    const index = keys.findIndex(k => k.dataset.key === instrument.dataset.active);
    const key = keys[(index + step + keys.length) % keys.length];
    choose(key.dataset.key);
    if (focus) key.focus({preventScroll:true});
  }
  keys.forEach(key => key.addEventListener('click', () => choose(key.dataset.key)));
  instrument.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      cycle(e.key === 'ArrowRight' ? 1 : -1,true);
    }
  });
  const display = one('.display');
  let start, suppressClick = false;
  display.addEventListener('pointerdown', e => {
    if (e.isPrimary) {
      start = [e.clientX,e.clientY];
      suppressClick = false;
    }
  });
  display.addEventListener('pointercancel', () => { start = null });
  display.addEventListener('pointerup', e => {
    if (!start || !e.isPrimary) return;
    const dx = e.clientX - start[0], dy = e.clientY - start[1];
    start = null;
    if (Math.abs(dx) > 31 && Math.abs(dx) > Math.abs(dy)*1.5) {
      suppressClick = true;
      cycle(dx < 0 ? 1 : -1,false);
    }
  });

  function fillSheet(id) {
    const project = projects[id];
    one('#case-name').textContent = project.name;
    one('#case-type').textContent = localized(project.type);
    one('.case-summary').textContent = localized(project.summary);
    one('.case-role').textContent = localized(project.role);
    one('.case-notes').textContent = localized(project.notes);
    one('.case-tools').textContent = project.tools;
    one('#source').href = sources.get(id);
    const image = one('#case-art');
    image.className = 'art ' + (project.art || '');
    image.hidden = !project.art;
    const refs = one('.case-refs');
    refs.replaceChildren();
    for (const [number,english,persian] of project.refs || []) {
      const link = document.createElement('a');
      link.href = sources.get(id) + '/pull/' + number;
      link.textContent = localized([english,persian]) + ' #' + number;
      refs.append(link);
    }
  }
  function openSheet(id) {
    if (!sources.has(id)) return;
    choose(id);
    fillSheet(id);
    activeSheet = id;
    if (!dialog.open) {
      root.classList.add('lock');
      dialog.showModal();
    }
    dialog.scrollTop = 0;
    one('.close').focus({preventScroll:true});
  }
  function hideSheet() {
    activeSheet = null;
    root.classList.remove('lock');
    if (dialog.open) dialog.close();
    if (lastSource) {
      const target = lastSource.hidden ? previews.find(p => !p.hidden) : lastSource;
      target?.focus({preventScroll:true});
    }
    lastSource = null;
  }
  function route() {
    if (!canOpenSheet) return;
    const match = /^#project-([a-z]+)$/.exec(location.hash);
    if (match && sources.has(match[1])) {
      if (activeSheet !== match[1]) openSheet(match[1]);
    } else if (dialog.open) hideSheet();
  }
  function goToSheet(id,replace=false) {
    if (!sources.has(id)) return;
    const ownsHistory = replace ? Boolean(history.state?.pocketSheet) : true;
    try {
      history[replace ? 'replaceState' : 'pushState']({pocketSheet:ownsHistory},'','#project-' + id);
    } catch {}
    openSheet(id);
  }
  function closeSheet() {
    if (history.state?.pocketSheet && location.hash.startsWith('#project-')) {
      history.back();
    } else {
      try { history.replaceState(null,'',location.href.split('#')[0]) } catch {}
      hideSheet();
    }
  }
  all('a[data-case]').forEach(link => {
    if (canOpenSheet) link.setAttribute('aria-haspopup','dialog');
    link.addEventListener('click',e => {
      if (link.classList.contains('preview') && suppressClick && e.detail !== 0) {
        suppressClick = false;
        e.preventDefault();
        return;
      }
      if (!canOpenSheet || e.button !== 0 || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      lastSource = link;
      goToSheet(link.dataset.case);
    });
  });
  one('.close').addEventListener('click',closeSheet);
  dialog.addEventListener('cancel',e => { e.preventDefault(); closeSheet() });
  dialog.addEventListener('click',e => { if (e.target === dialog) closeSheet() });
  one('#next-project').addEventListener('click',() => {
    goToSheet(projectKeys[(projectKeys.indexOf(activeSheet) + 1) % projectKeys.length],true);
  });
  window.addEventListener('popstate',route);
  window.addEventListener('hashchange',route);
  route();

  one('.copy').addEventListener('click',async () => {
    const email = one('.email');
    const status = one('#copy-status');
    let copied = false;
    try {
      await navigator.clipboard.writeText(email.textContent);
      copied = true;
    } catch {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(email);
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand('copy') } catch {}
        if (copied) selection.removeAllRanges();
      }
    }
    status.textContent = copied ? localized(['Email copied','ایمیل کپی شد']) : localized(['Select the address and copy it manually.','آدرس ایمیل رو انتخاب و کپی کن.']);
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { status.textContent = '' },3000);
  });
})();
