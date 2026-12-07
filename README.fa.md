<p align="center">
  <img src="./assets/readme/hero.webp" width="100%" alt="image-craft: یک مهارت برای ایجنت‌های کدنویسی. ایجنت شما با ورودِ خودِ شما به ChatGPT و بدون کلید API تصویر واقعی می‌سازد و پیش از تحویل، خودش به آن نگاه می‌کند. این تصویر، ترمینالی دههٔ هشتادی که دوربین چاپ فوری هم هست، را خودِ مهارت ساخته است.">
</p>

<p align="center"><a href="./README.md">English</a> · <b>فارسی</b></p>

<div dir="rtl">

# image-craft

**مهارتی برای ایجنت‌های کدنویسی که با آن، ایجنت برای همان کاری که در دست دارد تصویر واقعی می‌سازد؛ از راه همان Codex CLI که خودتان با حساب ChatGPT در آن وارد شده‌اید.** کلید API لازم نیست. این مهارت فقط اتصال نیست: به ایجنت یاد می‌دهد پرامپت را چطور بنویسد، چه سبکی انتخاب کند، چطور به نتیجه نگاه کند و دوباره بسازد، و فایل را چطور برای وب آماده و تحویل کند.

یک تصویر سرصفحه بخواهید، یک کاور برای نوشتهٔ بلاگ، عکس محصول، استیکر، یا چند تصویرِ هم‌خانواده. ایجنت یک بریف می‌نویسد، تصویرها را در پس‌زمینه می‌سازد، تک‌تکشان را خودش باز می‌کند و می‌بیند، ایرادها را برطرف می‌کند، و بعد فایل‌ها را برش می‌زند، تبدیل می‌کند و با متن جایگزین (alt) سر جایشان می‌گذارد.

</div>

<p align="center">
  <img src="./assets/readme/gallery.webp" width="100%" alt="هشت تصویر ساختهٔ مهارت: سینی تاریک‌خانه زیر نور قرمز، نانوایی در غروب با تابلوی «نان تازه»، دیورامای سفالیِ یک کارگاه، سه چاپ ریسوگرافِ هم‌خانواده از فانوس دریایی و قایق بادبانی و رصدخانه، یک پوستر لترپرس با نوشتهٔ IMAGE CRAFT، و استیکر نقاشی‌شدهٔ یک دوربین.">
</p>

<div dir="rtl">

همهٔ تصویرهای این صفحه را خودِ مهارت ساخته، هر کدام در یک برداشت. متن دقیق پرامپت‌ها در پوشهٔ [<code dir="ltr">examples/</code>](./examples) هست.

## نصب

**Claude Code**، به‌صورت پلاگین:

</div>

```text
/plugin marketplace add nyxon-tech/image-craft
/plugin install image-craft@nyxon
```

<div dir="rtl">

**هر ایجنتی که Agent Skills را می‌خواند** (Codex، Cursor، Gemini CLI، Copilot و بقیه)، با ابزار [<code dir="ltr">skills</code>](https://github.com/vercel-labs/skills):

</div>

```bash
npx skills add nyxon-tech/image-craft
```

<div dir="rtl">

**دستی:** پوشهٔ <code dir="ltr">skills/image-craft</code> را در پوشهٔ مهارت‌های ایجنت خودتان کپی کنید؛ مثلاً <code dir="ltr">~/.claude/skills/image-craft</code>.

بعد از نصب یک نشست تازه باز کنید. ایجنت‌ها مهارت‌ها را هنگام شروع نشست بار می‌کنند.

### پیش‌نیازها

- [OpenAI Codex CLI](https://github.com/openai/codex) که با حساب ChatGPT خودتان در آن وارد شده باشید. طبق مستندات OpenAI، ساخت تصویر در پلن رایگان در دسترس نیست.
- Node.js نسخهٔ ۱۸ یا بالاتر برای اسکریپت کمکی. این اسکریپت هیچ وابستگی‌ای ندارد.
- ایجنتی که بتواند دستور شل اجرا کند و فایل تصویر را باز کند.

هر وقت خواستید اتصال را بسنجید. خروجی JSON است و <code dir="ltr">"ready": true</code> یعنی آمادهٔ ساخت تصویرید:

</div>

```bash
node skills/image-craft/scripts/imagegen.mjs check
```

<div dir="rtl">

## اولین اجرا

همان چیزی را که لازم دارید، به زبان خودتان بگویید:

> سرصفحهٔ index.html الان فقط یک مستطیل سبز است. یک تصویر واقعی برایش بساز که به برند بخورد (چای برگ، یک صبح آرام) و درست توی صفحه جا بده.

</div>

<table dir="rtl">
  <tr>
    <td width="42%"><img src="./examples/images/fresh-agent-morning-tea.webp" alt="یک فنجان سفالی بی‌دسته با چای کهربایی که در نور صبحِ پنجره بخار می‌کند، کنار ظرفی سفالی از برگ‌های تیرهٔ چای و یک قوری شیشه‌ای روی میز چوبی."></td>
    <td dir="rtl">
      <p>همین یک جمله را به ایجنتی دادیم که جز این مهارت چیزی نداشت. نتیجه این تصویر و یک صفحهٔ کامل بود:</p>
      <ul>
        <li>صفحه را خواند، دید جای تصویر ۴:۵ است و رنگ‌ها کرم و سبز و آجری‌اند، و یک عکس آرام با نور روز را انتخاب کرد؛</li>
        <li>بریف نوشت، <b>یک</b> تصویر در ۸۶ ثانیه ساخت، بازش کرد و داوری‌اش کرد؛</li>
        <li>خروجی AVIF و WebP و JPEG در دو عرض گرفت، از ۲۳ کیلوبایت؛</li>
        <li>یک <code dir="ltr">&lt;picture&gt;</code> با عرض و ارتفاع و متن جایگزین در سرصفحه گذاشت؛</li>
        <li>دو ایراد کوچک را گزارش کرد و صریح گفت تصویر ساختهٔ هوش مصنوعی است.</li>
      </ul>
      <p>بریف و پروندهٔ پرامپت در <a href="./examples">examples</a> هست.</p>
    </td>
  </tr>
</table>

<div dir="rtl">

## چطور کار می‌کند

</div>

<p align="center">
  <img src="./assets/readme/how-it-works.svg" width="100%" alt="پنج گام: ایجنت بریف می‌نویسد؛ اسکریپت کمکی codex exec را در یک پوشهٔ موقتِ خالی اجرا می‌کند؛ نسخه‌های اصلی PNG همراه با فایل پرامپت برمی‌گردند؛ ایجنت هر کدام را باز و داوری می‌کند و برای هر ایرادِ مشخص یک برداشت دوباره می‌گیرد؛ در پایان برش می‌زند، تبدیل می‌کند و با متن جایگزین سر جایش می‌گذارد.">
</p>

<div dir="rtl">

**بریف** یک فایل مارک‌داون است. متنِ پیش از اولین <code dir="ltr">##</code> ظاهرِ مشترک است؛ هر عنوان <code dir="ltr">##</code> نام یک فایل است و متنِ زیرش پرامپت همان تصویر:

</div>

```markdown
# Pricing page art

A two-colour risograph print in coral and deep navy ink on cream paper. Flat shapes,
coarse halftone dots, visible paper grain. No gradients, no text, no watermark.

## hero-pricing.png

Wide landscape image, 16:9.

A lighthouse on a low headland at night, small in the lower left third; its beam
crosses the sky as one coral wedge. The right half of the sky is empty.
```

<div dir="rtl">

اسکریپت کمکی بریف را به <code dir="ltr">codex exec</code> می‌دهد و Codex هر تصویر را با ابزار داخلیِ ساخت تصویرش می‌سازد:

</div>

```bash
node skills/image-craft/scripts/imagegen.mjs run pricing.brief.md --out design/images
```

<div dir="rtl">

- Codex در یک پوشهٔ تازه و خالی، بیرون از هر مخزنی و با سندباکس <code dir="ltr">workspace-write</code> کار می‌کند. دستش به پروژهٔ شما نمی‌رسد.
- کنار هر تصویر یک فایل <code dir="ltr">.prompt.json</code> ذخیره می‌شود با متن دقیق پرامپت، تاریخ و تصویرهای مرجع. هیچ فایلی بازنویسی نمی‌شود: برداشت دوباره با نام <code dir="ltr">hero-pricing-v2.png</code> ذخیره می‌شود.
- به Codex گفته می‌شود برای هر تصویر فقط یک بار تلاش کند و کار خودش را داوری نکند. داوری و برداشت دوباره کارِ ایجنت است؛ جایی که شما می‌بینید و فقط به اندازهٔ لازم هزینه دارد.
- با <code dir="ltr">--ref anchor.jpg</code> یک تصویرِ پذیرفته‌شده به‌عنوان مرجع داده می‌شود. سه چاپ ریسوگرافِ بالا همین‌طور با هم جور شده‌اند.

## مهارت چه چیزهایی بلد است

| فایل | موضوع |
| --- | --- |
| [<code dir="ltr">SKILL.md</code>](./skills/image-craft/SKILL.md) | کِی تصویر بسازد و کِی با کد بکشد، هشت گام کار، قاعده‌ها |
| [<code dir="ltr">prompt-craft.md</code>](./skills/image-craft/references/prompt-craft.md) | اجزای یک پرامپت، شکل و اندازه‌های سنجیده‌شده، ناحیه‌بندی ترکیب، واژگان عکس و چاپ و سه‌بعدی و گرافیک، متن در تصویر، پس‌زمینهٔ شفاف، مجموعه‌های هم‌خانواده، دستورِ یازده نوع تصویر |
| [<code dir="ltr">styles.md</code>](./skills/image-craft/references/styles.md) | ۲۵ سبکِ نام‌دار با واژه‌ها و یک نمونه و خطای رایج هر کدام؛ روش انتخاب، و اینکه وقتی ظاهر باز است فقط یک بار از شما بپرسد |
| [<code dir="ltr">style-file.md</code>](./skills/image-craft/references/style-file.md) | فایل <code dir="ltr">IMAGE-STYLE.md</code>: جهتِ تصویریِ پروژه که یک بار نوشته می‌شود و هر بار به کار می‌رود |
| [<code dir="ltr">review-loop.md</code>](./skills/image-craft/references/review-loop.md) | نگاه کن، داوری کن، دوباره بساز، بایست: چه چیزی تصویر را رد می‌کند، چه چیزی فقط سلیقه است، حداکثر سه دور |
| [<code dir="ltr">delivery.md</code>](./skills/image-craft/references/delivery.md) | نام‌گذاری، پوشه‌ها، چه چیزی کامیت شود، AVIF و WebP و JPEG با sharp و Pillow و ffmpeg و ImageMagick، پاک‌سازی برش شفاف، اندازه‌های شبکه‌های اجتماعی و اپ، HTML، متن جایگزین، اعلام اینکه تصویر ساختگی است |
| [<code dir="ltr">connection.md</code>](./skills/image-craft/references/connection.md) | اسکریپت کمکی، جای CLI در ویندوز و مک و لینوکس، ورود به حساب، زمان و هزینه، اجرا بدون Node |
| [<code dir="ltr">troubleshooting.md</code>](./skills/image-craft/references/troubleshooting.md) | خارج‌بودن از حساب، سقف مصرف، پر بودن ظرفیت، رد شدن درخواست، تمام‌شدن مهلت، فایل گم‌شده، به‌روزرسانی‌ای که جای باینری را عوض کرده |

### سبک‌ها در یک نگاه

| خانواده | سبک‌ها |
| --- | --- |
| عکاسی | Documentary Film · Studio Product · Cinematic Night · Daylight Editorial · Macro Material · Overhead Flat Lay |
| چاپ و تصویرگری | Risograph · Screen Print Poster · Gouache Storybook · Loose Watercolour · Ink and Wash · Linocut · Cut Paper Collage · Flat Vector · Line Drawing · Mid-Century Editorial · Pixel Art |
| سه‌بعدی و دست‌ساز | Clay Diorama · Soft Toy Render · Glass and Light · Paper Craft |
| گرافیک و انتزاعی | Blueprint · Duotone · Grain Gradient · Contour Lines |

وقتی درخواست شما یا خودِ پروژه ظاهر را روشن کرده باشد، ایجنت تصمیم می‌گیرد و به شما می‌گوید. وقتی باز باشد، یک بار و با سه گزینهٔ مشخص می‌پرسد. سبک با ماده و ردِ ابزارش توصیف می‌شود، نه با نام یک هنرمندِ زنده.

### فایل سبک برای پروژهٔ شما

اولین باری که پروژه تصویری برای دیده‌شدن لازم دارد، ایجنت می‌تواند جهت را در <code dir="ltr">IMAGE-STYLE.md</code> ثبت کند: ماده، رنگ‌ها با نقششان، نور، ترکیب‌بندی، چیزهایی که نباید باشد، یک بلوک سبکِ آمادهٔ چسباندن، و تصویرهای پذیرفته‌شده‌ای که لنگرِ ظاهرند. از آن به بعد هر تصویر از همین فایل شروع می‌شود و آن سؤال دیگر پرسیده نمی‌شود. الگو: [<code dir="ltr">IMAGE-STYLE.template.md</code>](./skills/image-craft/assets/IMAGE-STYLE.template.md).

## قاعده‌هایی که مهارت نگه می‌دارد

- چهرهٔ هیچ آدم واقعی بدون رضایت خودش ساخته نمی‌شود؛ شخصیت‌ها و لوگوهای ثبت‌شده هم ساخته نمی‌شوند.
- هیچ دادهٔ شخصی در پرامپت نمی‌آید. پرامپت از دستگاه شما بیرون می‌رود و OpenAI آن را پردازش می‌کند.
- پرچم‌های <code dir="ltr">--dangerously-…</code>، پرچم <code dir="ltr">--trust</code> و سندباکسِ دسترسی کامل هرگز به کار نمی‌روند.
- ورود به حساب با خودِ شماست. اگر CLI از حساب خارج باشد، ایجنت دستور را به شما می‌دهد و می‌ایستد. به رمز، کد یا توکن دست نمی‌زند.
- تصویر ساخته‌شده هرگز به‌جای عکس واقعی از محصول، مکان، آدم یا رویدادِ واقعی جا زده نمی‌شود.
- استفاده در چارچوب شرایط و سیاست‌های OpenAI می‌ماند: CLI رسمی، ورودِ خودِ شما، روی دستگاه خودتان، برای کار خودتان.

## محدودیت‌ها، بی‌تعارف

- **زمان.** کمتر از یک دقیقه برای راه‌افتادن Codex، بعد یک تا یک‌ونیم دقیقه برای هر تصویر.
- **هزینه.** هر تصویر از سقف مصرف Codex شما کم می‌کند. به گفتهٔ OpenAI نوبت‌هایی که تصویر می‌سازند سه تا پنج برابر سریع‌تر آن را مصرف می‌کنند.
- **اندازه.** ابزار از راه Codex تنظیم اندازه ندارد؛ شکل تصویر از واژه‌های پرامپت می‌آید. نتیجه‌های سنجیده‌شده: ۱:۱ می‌شود ۱۲۵۴ × ۱۲۵۴، ۳:۲ می‌شود ۱۵۳۶ × ۱۰۲۴، ۱۶:۹ می‌شود ۱۶۷۲ × ۹۴۱ و ۴:۵ می‌شود ۱۱۲۲ × ۱۴۰۲. بزرگ‌نمایی در کار نیست.
- **متن.** چند واژهٔ درشت درست درمی‌آید؛ در آزمون‌های ما هم به لاتین و هم در یک تابلوی دوکلمه‌ای فارسی. متن بلند، ریز یا دقیق جایش در HTML و SVG است.
- **آیکن و لوگو.** نشانِ تختِ هندسی کمی نامنظم درمی‌آید. مهارت این‌ها را به SVG می‌سپارد.
- **سکوها.** روی ویندوز ۱۱ با Codex CLI 0.174.0 در ۷ دسامبر ۲۰۲۶ آزموده شده. مسیرهای مک و لینوکس از مستندات OpenAI آمده و ما آن‌ها را اجرا نکرده‌ایم.
- **باینریِ همراهِ اپ.** وقتی Codex در <code dir="ltr">PATH</code> نباشد، اسکریپت کمکی می‌تواند از نسخهٔ داخل اپ دسکتاپ استفاده کند. آن نسخه راه ورودِ مستندی نیست؛ نصبِ مستقل راهِ مطمئن است.

## آزمون

سه اجرای دستی و سه اجرا با ایجنت‌های تازه‌ای که فقط فایل‌های مهارت را داشتند: ۱۳ تصویر که تک‌تکشان باز و داوری شدند. چهار سناریو هم با مهارت و هم بدون آن اجرا شد؛ با مهارت ۲۴ از ۲۴ بررسی قبول شد و بدون آن ۱۴ از ۲۴. اینکه در هر تصویر چه دیده شد، چه چیزی خراب درآمد و چه چیزهایی آزموده نشد در [<code dir="ltr">docs/TESTING.md</code>](./docs/TESTING.md) آمده است.

## سپاس و منابع

هیچ متنی از این‌ها کپی نشده؛ ایده‌هایی که از آن‌ها آموختیم این‌جا نام برده شده است.

- مهارت [<code dir="ltr">imagegen</code>](https://github.com/openai/skills/tree/main/skills/.system/imagegen) از OpenAI (Apache-2.0): چقدر دقیق باید بود، کِی بیت‌مپ ابزارِ اشتباه است، بازنویسی‌نکردنِ نتیجه.
- [JimLiu/baoyu-skills](https://github.com/JimLiu/baoyu-skills) (MIT): سبک به‌عنوان چند جزء جدا، نگه‌داشتن پرامپت روی دیسک، یک لنگر برای کل مجموعه.
- [google-labs-code/design.md](https://github.com/google-labs-code/design.md) و [stitch-skills](https://github.com/google-labs-code/stitch-skills) (Apache-2.0): یک مرجعِ مشخص از صفت‌ها بهتر است؛ رنگ با نام و مقدار و نقش.
- [veryCoolTimo/imagegen-skills](https://github.com/veryCoolTimo/imagegen-skills) (MIT): ترکیب‌بندی به‌صورت ناحیه، فیلدهای فایل سبک، گفتنِ فرض‌ها.
- [ssonbol580/nano-banana-skill](https://github.com/ssonbol580/nano-banana-skill) (MIT): داوری به ترتیب شدت و سقف‌گذاشتن روی دورها.
- [Leonxlnx/imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) و [freestylefly/awesome-gpt-image-2](https://github.com/freestylefly/awesome-gpt-image-2) (MIT): دام‌های هر نوع تصویر.
- [anthropics/skills](https://github.com/anthropics/skills) (Apache-2.0): ساختار و آزمونِ یک مهارت.
- راهنماهای پرامپت‌نویسی [OpenAI](https://developers.openai.com/api/docs/guides/image-generation)، [Google](https://docs.cloud.google.com/vertex-ai/generative-ai/docs/image/img-gen-prompt-guide) و [Black Forest Labs](https://docs.bfl.ai/guides/prompting_guide_flux2)، و [مستندات Codex](https://github.com/openai/codex).

## مجوز

[MIT](./LICENSE). تصویرهای این مخزن با خودِ مهارت ساخته شده‌اند و به‌عنوان نمونه ارائه می‌شوند.

image-craft پروژه‌ای مستقل است و هیچ وابستگی، حمایت یا تأییدی از سوی OpenAI ندارد. ChatGPT و Codex نشان‌های تجاری OpenAI هستند.

</div>
