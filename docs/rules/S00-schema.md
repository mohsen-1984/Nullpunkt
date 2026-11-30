**نول‌پونکت — Nullpunkt** · پیش‌نویس 0.3 — Draft 0.3 (2026-11-26)

*C از صفر — C von Null an — C from Zero*

*سند کاری برای نویسنده و ویراستار، نه برای فراگیر*

---

# طرح‌وارهٔ داده — Data Schema

همهٔ محتوا داده است (`S.DAT.01`): هر فایل `data/*.js` و `data/<فصل>/*.js` یک classic script است که یک شیء را در `window.Nullpunkt` ثبت می‌کند، تا از `file://` هم بار شود. صفحهٔ وب، Markdown، پاسخ‌نامه و گزارش checker از همین داده ساخته می‌شوند. این سند شکل هر رکورد را تعریف می‌کند.

**نماد فیلد:** `name` اجباری · `name?` اختیاری · `[T]` آرایه‌ای از T · `t3` رشتهٔ سه‌زبانه · `Id(X)` ارجاع به رکوردی از نوع X · ⚙ فیلد ساختنی.

---

## اصل‌ها — Principles

**نوشتنی و ساختنی — Authored and Generated** — فیلدهای ⚙ را نویسنده نمی‌نویسد؛ ابزار `tools/gen-expect.js` آن‌ها را با اجرای واقعی gcc و XCC می‌سازد (`S.CH.05`) و در پوشهٔ جدای `data/generated/` می‌نویسد، یک فایل برای هر درس، تا فایل‌های نوشتنی هرگز به دست ابزار بازنویسی نشوند. بارکننده (`lib/Data.js`) آن را کنار رکوردها می‌گذارد. هر ورودی ⚙ اثر انگشت (SHA-256) ورودی‌هایش و نسخهٔ دو کامپایلر را نگه می‌دارد؛ اگر کد یا ورودی عوض شود و ⚙ دوباره ساخته نشود، checker خطای «کهنه — stale» می‌دهد.

**شماره ذخیره نمی‌شود — No Stored Numbers** — شمارهٔ درس، فصل، حرف بند و شمارهٔ قلم از کاتالوگ و جایگاه ساخته می‌شوند (`S.HDG.04`).

**رشتهٔ سه‌زبانه — t3** — شیء `{fa, de, en}`؛ هر سه اجباری و ناتهی (`S.DAT.02`). متن آن از زیرمجموعهٔ بستهٔ Markdown درون‌خطی پیروی می‌کند (`S.MRK.01`).

```js
{ fa: "یک [[term:T.variable]] جعبه‌ای با نام است.",
  de: "Eine [[term:T.variable]] ist eine Box mit Namen.",
  en: "A [[term:T.variable]] is a named box." }
```

**کد هرگز t3 نیست — Code Is Never t3** — کد، ورودی، خروجی و پیام کامپایلر رشتهٔ سادهٔ انگلیسی‌اند (`S.TYP.16`).

---

## فایل‌ها — Files

| فایل | Id | محتوا |
|---|---|---|
| `data/registry.js` | — | زبان‌ها، فایل‌های مشترک، سری‌ها و پوشهٔ فصل‌هایشان به ترتیب |
| `data/S00-glossary.js` | `S00G` | اصطلاح‌نامه، مشترک همهٔ سری‌ها |
| `data/S00-prompts.js` | `S00P` | پرامپت مادر و الگوهای `AI-*` |
| `data/S00-registry.js` | `S00R` | رجیستری بلوک‌ها، نوع بندها، نوع یادداشت‌ها، بعدها و منبع‌های اشتباه، نوع تقابل، آیکون‌ها |
| `data/C00-conventions.js` | `C00` | قواعد سری C، سازه‌ها (`K.*`)، تکه‌های مجاز (`CH.*`)، کمبودهای XCC |
| `data/C00-mistakes.js` | `C00M` | همهٔ اشتباه‌های رایج سری C |
| `data/C02-values-and-variables/chapter.js` | `C02` | دفتر فصل (chapter register): عنوان، درس‌ها به ترتیب با دقیقه، پیش‌نیاز و توانایی‌ها، واحد مرور |
| `data/C02-values-and-variables/L04.js` | `C.L04` | یک فایل برای هر درس: کدها و واحد همان درس؛ `O01.js` برای درس‌های فصل 0، `REV.js` برای واحد مرور (`C02.REV`) |
| `data/generated/C02-values-and-variables/L04.js` | — | ⚙ نتیجهٔ واقعی کدها و تست‌های همان درس؛ ساختهٔ `tools/gen-expect.js` |
| `data/generated/outline.js` | — | ⚙ قلم‌های تمرین هر درس، تا مسیر یادگیری پیشرفت را بی بار کردن درس‌ها نشان دهد |
| `data/ids-baseline.js` | — | فهرست Idهای منتشرشده (`S.ID.01`) — هنوز ساخته نشده؛ Idهای بازنشسته فعلاً در فیلد `retired` همان فایلی‌اند که رکوردشان را داشت (اشتباه‌ها: `C00M`) |

**یک کاتالوگ — One Catalog:** دفترهای فصل‌ها جدا نوشته می‌شوند ولی یک کاتالوگ‌اند: `lib/Data.js` آن‌ها را به ترتیب `registry.js` در حافظه به هم می‌پیوندد (`ix.catalog`)، و صفحه‌ها و ابزارها فقط همین کاتالوگ پیوسته را می‌بینند. نام پوشه `Cnn-name` است و Id فصل بخش اول آن.

**بار کردن — Loading:** صفحه فایل‌های مشترک و `outline.js` را خودش بار می‌کند؛ `lib/Data.js` همهٔ دفترهای فصل را، و بعد فقط درس‌هایی را که صفحه نشان می‌دهد، به‌علاوهٔ درس‌هایی که آن‌ها به کدشان ارجاع می‌دهند (مثلاً کد «غلط» و «درست» یک اشتباه). جست‌وجو بقیه را در اولین باز شدن بار می‌کند. Node (checker و ابزارها) همه را بار می‌کند.

**پوشش فایل — File Envelope**

```js
(function (g) {
  var N = g.Nullpunkt, R = String.raw, H = g.NullpunktData.helpers;   // T, P, LI, NOTE, CODE, BAND …
  N.files["C.L12"] = { id: "C.L12", kind: "lesson", chapter: "C04", version: "0.1.0", code: [ /* … */ ], unit: { /* … */ } };
})(typeof window !== "undefined" ? window : globalThis);
```

دفتر فصل در `N.chapters["C04"]` ثبت می‌شود. `H` کوتاه‌نویسی نویسنده است (`lib/Data.js`)؛ داده همان شیء ساده می‌ماند.

---

## فهرست مرکزی — registry

| فیلد | شرح |
|---|---|
| `languages` | `["fa", "de", "en"]` — ترتیب نمایش در انتخاب‌گر زبان |
| `languageNames` | نام هر زبان به خودش |
| `files` | [Id فایل] — فایل‌های مشترک، به ترتیب بار کردن |
| `series` | [series] — هر سری با `chapters`: فهرست نام پوشهٔ فصل‌ها به ترتیب |
| `baseline` | مسیر `ids-baseline.js` (هنوز نیست) |

نسخهٔ مجموعه در `site/config.js` است، نه اینجا.

### سری — series

| فیلد | شرح |
|---|---|
| `id` | `C` یا `X` |
| `title` | t3 |
| `standard` | `"C17"` برای سری C (`O-04`) |
| `chapters` | [نام پوشه] در `registry.js`؛ [chapter] در کاتالوگ پیوسته |

### فصل: دفتر فصل — chapter register (`chapter.js`)

| فیلد | شرح |
|---|---|
| `id` | Id فایل، مثل `C04` |
| `title` | t3 |
| `lessons` | [lesson] |
| `orientation?` | `true` برای فصل 0 |
| `review` | `{ id, status, minutes?, cando? }` — واحد مرور پایان فصل (`C04.REV`)، با دقیقه و پنج توانایی وقتی `written` است |
| `langStatus` | `{ fa, de, en }` هر کدام `"draft"`، `"preview"` یا `"reviewed"` — `S.LNG.05` |

### درس (در دفتر فصل) — lesson

عنوان و جایگاه درس فقط اینجا تعریف می‌شود.

| فیلد | شرح |
|---|---|
| `id` | `C.L12` |
| `status` | `planned` · `written` — درس `written` فایل خودش را در پوشهٔ فصل دارد |
| `title` | t3 |
| `minutes` | زمان تخمینی، 15 تا 25 |
| `prereq` | [Id(lesson)] — پیش‌نیاز مستقیم |
| `introduces` | [Id(construct)] — سازه‌هایی که این درس آموزش می‌دهد؛ پایهٔ وارسی نشت ساختار (`S.CH.06`) |
| `topics` | [{ `id`, `stage` }] — مبحث مارپیچ و گذر آن (1، 2 یا 3) |
| `cando` | [t3] — دقیقاً پنج توانایی خودسنجی، هر کدام با «بتوانی / kannst du / you can» |

---

## درس: فایل درس — lesson file

| فیلد | شرح |
|---|---|
| `id` | `C.L12` · `C04.REV` — نام فایل از آن ساخته می‌شود: `L12.js` · `REV.js` |
| `kind` | `"lesson"` |
| `chapter` | `"C04"` — باید با دفتر فصل بخواند |
| `version` | نسخهٔ معنایی فایل |
| `code` | [code] — کدهای همین درس؛ Id هر کد با Id درس شروع می‌شود |
| `unit` | unit |

## واحد — unit

| فیلد | شرح |
|---|---|
| `type` | `lesson` · `review` · `appendix` · `prose` |
| `id` | `C.L12` · `C04.REV` · `C04.APX1` |
| `title?` | t3 — برای درس از کاتالوگ خوانده می‌شود و اینجا نمی‌آید |
| `blocks?` | [block] — درس به ترتیب اسکلت `C00`؛ واحد مرور به ترتیب `reviewSkeleton` همان فایل |
| `content?` | [node] — واحدهای غیر درس |
| `allow?` | [Id(rule)] — معافیت صریح (`S.ID.04`) |


**واحد مرور — Review Unit:** Id آن `Cnn.REV` است و فایلش `REV.js` در پوشهٔ همان فصل است؛ دقیقه و توانایی‌هایش در دفتر فصل (`review`) می‌آیند؛ کدها، بندها و قلم‌هایش زیر همان Id نام می‌گیرند (`C02.REV.K01`، `C02.REV.X03.01`). `lib/Data.js` آن را درست پس از آخرین درس فصل در مسیر می‌گذارد، با عنوان «مرور: نام فصل» از رجیستری؛ پس درخت دوره، صفحهٔ بعد و قبل و جست‌وجو آن را مثل یک درس می‌بینند. نردبان سازه‌ها برایش همان آخرین درس فصل است.

## بلوک — block

| فیلد | شرح |
|---|---|
| `block` | Id از رجیستری بلوک‌ها، مثل `machine` |
| `subtitle?` | t3 — فقط پس از دونقطه در عنوان |
| `content` | [node] — بلوک‌های `key`، `terms` و `selfcheck` محتوا ندارند و ساخته می‌شوند |

---

## گره محتوا — node

هر گره یک `type` دارد.

| type | فیلدها | شرح |
|---|---|---|
| `p` | `text` t3 | بند نثر |
| `list` | `items` [t3]، `ordered?` | فهرست؛ تودرتو نه |
| `table` | `head` [t3]، `rows` [[cell]] | cell یا t3 است یا `{ code: "…" }` |
| `note` | `kind`، `text` t3 | `kind`: `simplification` (`S.CH.03`) · `platform` · `c23` · `ub` · `exam` |
| `code` | `ref` Id(code)، `mode` | `mode`: `run` (قابل ویرایش و اجرا) · `static` (فقط خواندنی) · `predict` (اجرا پس از ثبت پیش‌بینی) |
| `trace` | `ref` Id(code)، `vars` [string]، `rows` ⚙ | جدول ردیابی؛ ردیف‌ها با اجرای ابزاری‌شدهٔ کد ساخته می‌شوند (`lib/Trace.js`: پس از هر خط statement در `main` یک snapshot؛ هر statement در خط خودش؛ متغیرهای نوع پایه که در `main` اعلان شده‌اند). `—` یعنی هنوز اعلان نشده، `?` یعنی هنوز مقدار نگرفته |
| `memory` | `ref` Id(code)، `line`، `boxes` | نقشهٔ حافظه در یک خط؛ `boxes` نوشتنی: [{ `name`, `type`, `value`, `addr?`, `points?` }] |
| `mistakes` | `refs` [Id(mistake)] | جدول اشتباه‌ها، ساخته از رکوردها |
| `diagnostic` | `ref` Id(code) | درمانگاه خطا: پیام ⚙ gcc و XCC همراه توضیح |
| `map` | `rows` [{ `from`, `to`, `contrast` }] | جدول نگاشت برای `CT.form` |
| `band` | `ref` Id(band) | جای بند تمرین |
| `prompt` | `ref` Id(prompt)، `lessonText?` | پرامپت؛ فقط در بلوک `ai` |

---

## کد — code

| فیلد | شرح |
|---|---|
| `id` | `C.L12.K03` |
| `title?` | t3 |
| `source` | رشته — کد کامل، با قاعده‌های `S.STY` |
| `intent` | `ok` · `compile-error` · `warning` · `runtime-error` · `ub` · `platform` · `random` (هر اجرا نتیجهٔ دیگری دارد، مثل `rand` با seed از ساعت: هر دو compiler بی warning می‌سازند، ولی نتیجه ثبت نمی‌شود و فراگیر خودش اجرا می‌کند) |
| `stdin?` | رشته — ورودی برنامه؛ صفحه آن را زیر کد نشان می‌دهد و جعبهٔ ورودی را با آن پر می‌کند |
| `args?` | [string] |
| `files?` | `{ "name.txt": "…" }` — فایل‌های اولیهٔ دایرکتوری کار |
| `mistake?` | Id(mistake) — اگر این کد نمونهٔ «غلط» یک اشتباه است |
| `expect` ⚙ | `{ gcc: result, xcc: result, hash }` |
| `allow?` | [Id(rule)] |

**result ⚙:** `{ compiled, diagnostics: [{ line, col, severity, message }], stdout, stderr, exitCode, trap }`.

**هماهنگی دو کامپایلر:** اگر `intent` برابر `ok` باشد، `expect.gcc.stdout` و `expect.xcc.stdout` باید یکی باشند؛ وگرنه کد باید `intent: "platform"` بگیرد و هر دو خروجی نشان داده می‌شوند (`S.STD.02`). اگر `intent` برابر `compile-error` باشد، هر دو کامپایلر باید خطا بدهند. خط گزارش‌شده می‌تواند فرق کند — مثلاً برای `;` جاافتاده gcc خط همان statement و XCC خط بعد را نشان می‌دهد — و درمانگاه خطا همین تفاوت را آموزش می‌دهد.

---

## اشتباه — mistake

| فیلد | شرح |
|---|---|
| `id` | `E-07` |
| `dim` | حرف بُعد — همان حرف اول Id |
| `src` | `SRC.math` · `SRC.language` · `SRC.prior` · `SRC.developmental` |
| `contrast?` | `CT.false` · `CT.form` · `CT.new` — اجباری برای منبع انتقالی، ممنوع برای رشدی (`S.PIT.06`) |
| `title` | t3 — کوتاه |
| `wrong` | Id(code) — کد غلط؛ `intent` آن با `dim` می‌خواند (`E-` ← `compile-error`، `R-` ← `runtime-error`، …) |
| `right` | Id(code) — همان کد، درست‌شده؛ `intent: "ok"` |
| `why` | t3 — یک یا دو جمله |
| `lessons` | [Id(lesson)] ⚙ — درس‌هایی که آن را نشان می‌دهند |
| `practiced` | [Id(item)] ⚙ — قلم‌هایی که آن را فعال می‌کنند؛ تهی خطاست (`S.PIT.04`) |

**بازنشسته — retired:** فایل اشتباه‌ها فهرست `retired` دارد: `{ id, by, since, why }` — Id کنارگذاشته، جانشین آن (یا `—`)، نسخه و دلیل. checker خطا می‌گیرد اگر Id بازنشسته دوباره رکوردی شود یا جایی در داده به آن ارجاع شود (`S.ID.01`).

**نشانه ⚙:** نشانهٔ اشتباه — پیام کامپایلر یا خروجی — از `expect` کد `wrong` خوانده می‌شود و هرگز دستی نوشته نمی‌شود (`S.PIT.03`). برای `U-`، نشانه همان است که gcc با `-Wall -Wextra` و، اگر لازم شد، با sanitizer گزارش می‌دهد.

---

## بند تمرین — band

| فیلد | شرح |
|---|---|
| `id` | `C.L12.X02` |
| `type` | `B.predict` · `B.trace` · `B.parsons` · `B.complete` · `B.fix` · `B.review` · `B.modify` · `B.write` · `B.explain` |
| `title` | t3 — دستور کوتاه («پیش‌بینی کن — Predict the output») |
| `items` | [item] |

## قلم تمرین — item

| فیلد | شرح |
|---|---|
| `id` | `C.L12.X02.05` |
| `prompt?` | t3 — صورت مسئله |
| `activates?` | [Id(mistake)] — اشتباه‌هایی که این قلم عمداً فعال می‌کند |
| `why` | t3 — ستون «چرا»ی پاسخ‌نامه |

فیلدهای بقیه به نوع بند بستگی دارند:

| نوع | فیلدها | سنجش |
|---|---|---|
| `B.predict` | `code` Id(code)، `accept?` [string] | خروجی تایپ‌شده با ⚙ `stdout` (یا یکی از `accept`)، با نادیده‌گرفتن فاصلهٔ پایان سطر |
| `B.trace` | `code` Id(code)، `vars` [string]، `blanks` [{ `step`, `var` }] | خانه‌های خالی با ردیف‌های ⚙؛ `step` شمارهٔ ردیف از 1 است؛ checker خانه‌ای را که مقدارش `—` یا `?` است نمی‌پذیرد |
| `B.parsons` | `lines` [string]، `distractors?` [string]، `acceptOrders?` [[n]] | ترتیب ساخته‌شده کامپایل و با تست‌ها اجرا می‌شود؛ پس هر ترتیب درست دیگر هم پذیرفته است |
| `B.complete` | `template` (با `/*___*/` برای جای خالی)، `solution` | تست‌ها |
| `B.fix` | `broken` Id(code)، `solution` | تست‌ها؛ کد `broken` باید دست‌کم یک تست را رد کند |
| `B.review` | `code` Id(code)، `lines` [n]، `codes` [Id(mistake)] | خط‌ها و کدهای انتخاب‌شده |
| `B.modify` | `start` Id(code)، `solution` | تست‌ها |
| `B.write` | `starter?`، `solution` | تست‌ها، به‌علاوهٔ نمایش نمونه‌پاسخ پس از تلاش |
| `B.explain` | `model` t3، `ai?` Id(prompt) | نمونه‌پاسخ؛ بدون سنجش خودکار |

### تست — test

| فیلد | شرح |
|---|---|
| `id` | `C.L12.X02.05.T01` |
| `purpose` | `normal` · `edge` · `mistake` (`S.BND.02`) |
| `mistake?` | Id(mistake) — اجباری برای `purpose: "mistake"` |
| `stdin?` · `args?` · `files?` | مثل کد |
| `expect` ⚙ | خروجی `solution` با gcc |
| `rejects` ⚙ | آیا نسخهٔ «غلط» اشتباه مربوط این تست را رد می‌کند — برای `purpose: "mistake"` باید `true` باشد |

---

## اصطلاح — term

| فیلد | شرح |
|---|---|
| `id` | `T.pointer` |
| `en` | `"pointer"` — صورت مرجع |
| `use` | `{ fa, de }` — صورتی که در متن می‌آید؛ پیش‌فرض همان `en` (`S.LNG.02`) |
| `gloss` | `{ fa, de }` — معادل محلی برای اولین معرفی (`S.GLS.01`) |
| `alt?` | `{ fa: [], de: [] }` — معادل‌های دیگر؛ در متن ممنوع. checker صورت‌های `alt.fa` را در همهٔ متن فارسی داده، کاتالوگ هم، خطا می‌گیرد (`S.LNG.06`) |
| `deArticle` | `der` · `die` · `das` (`S.LNG.04`) |
| `def` | t3 — تعریف یک‌جمله‌ای |
| `series` | [`C`، `X`] |

## سازه — construct

| فیلد | شرح |
|---|---|
| `id` | `K.for` · `K.fn-scanf` · `K.h-stdlib` · `K.fmt-zu` |
| `kind` | `keyword` · `operator` · `type` · `function` · `header` · `format` · `literal` |
| `match` | توکن یا الگویی که checker در کد جست‌وجو می‌کند |
| `lesson` | ⚙ از `introduces` کاتالوگ |
| `ref?` | t3 — کارت مرجع کوتاه، برای `[[k:…]]` |

## تکهٔ مجاز — chunk

| فیلد | شرح |
|---|---|
| `id` | `CH.main-frame` |
| `match` | الگوی تکه، مثل `#include <stdio.h>` و `int main(void)` |
| `from` | Id(lesson) — از کجا مجاز است |
| `explainedIn` | Id(lesson) — کجا توضیح داده می‌شود (`S.CH.03`) |

## پرامپت — prompt

| فیلد | شرح |
|---|---|
| `id` | `AI-2` · `AI.MASTER` |
| `name` | `{ en, fa, de }` |
| `icon` | نام Lucide |
| `text` | رشتهٔ انگلیسی — حداکثر شش سطر، مگر `AI.MASTER` (`S.PRM.01`) |
| `guide` | `{ does: t3, give: t3, output: t3 }` (`S.PRM.02`) |
| `waits` | `true` اگر فراگیر اول می‌فرستد (`S.PRM.03`) |

---

## آنچه checker با این طرح‌واره می‌سنجد — What the Checker Verifies

- **شکل:** هر فیلد اجباری هست، هر `type` و `kind` از فهرست مجاز است، هر Id با الگوی خودش می‌خواند (`S.ID.02`).
- **ارجاع:** هر `ref`، `[[…]]` و Id(X) به رکوردی موجود از همان نوع اشاره می‌کند (`S.ID.03`).
- **سه زبان:** هر t3 سه رشتهٔ ناتهی دارد (`S.DAT.02`).
- **کهنگی:** هر ⚙ با `hash` ورودی‌هایش می‌خواند.
- **کد:** هر کد با `intent` خودش می‌خواند؛ هر `ok` در gcc و XCC یک خروجی دارد یا `platform` است.
- **نشت ساختار:** هیچ کدی در درس N سازه‌ای را به کار نمی‌برد که `lesson` آن بعد از N است، مگر تکهٔ مجاز (`S.CH.06`).
- **اشتباه:** منبع و نوع تقابل می‌خوانند (`S.PIT.01`، `S.PIT.06`)؛ `practiced` تهی نیست (`S.PIT.04`).
- **تمرین:** هر بند خودکار دست‌کم سه تست با سه `purpose` دارد و تست `mistake` واقعاً رد می‌کند (`S.BND.02`).
- **حجم:** هر فایل زیر 250 KB (`S.DAT.04`).
- **صفحه‌ها:** `index.html` و `lesson.html` هر فایل مشترک `data/*.js` و `data/generated/outline.js` را بار می‌کنند، هیچ فایل فصلی را خودشان بار نمی‌کنند (کار `lib/Data.js`)، و هیچ فایل محلی ناموجودی را صدا نمی‌زنند؛ هر پوشهٔ فصل در `registry.js` است، `chapter.js` دارد و فقط فایل درس‌هایی را که دفترش نام می‌برد (`S.DAT.06`).
