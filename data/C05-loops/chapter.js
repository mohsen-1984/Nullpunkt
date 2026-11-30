/* C05 — the register of chapter 5: Loops (data, S00-schema: chapter register).
   Titles, order, minutes and can-do statements of its lessons and its review unit; the lessons themselves are
   one file each in this folder. */
(function (g) {
    var N = g.Nullpunkt = g.Nullpunkt || { files: {} };
    (N.chapters = N.chapters || {}).C05 = {
        id: "C05", title: {"fa": "تکرار", "de": "Schleifen", "en": "Loops"}, langStatus: { fa: "draft", de: "draft", en: "draft" },
        lessons: [
            { id: "C.L15", status: "written",
                title: {"fa": "حلقهٔ while", "de": "Die while-Schleife", "en": "The while Loop"},
                minutes: 30, prereq: ["C.L14"], introduces: ["K.while"],
                topics: [{ id: "control", stage: 5 }, { id: "io", stage: 8 }],
                cando: [
                    { fa: "بتوانی با `while` چند خط را تا وقتی شرطی درست است تکرار کنی.", de: "Du kannst mit `while` einige Zeilen wiederholen, solange eine Bedingung wahr ist.", en: "You can repeat some lines with `while` as long as a condition is true." },
                    { fa: "بتوانی بگویی بدنهٔ یک حلقه چند بار اجرا می‌شود، صفر بار هم.", de: "Du kannst sagen, wie oft der Rumpf einer Schleife läuft, auch null Mal.", en: "You can say how many times a loop's body runs, zero times included." },
                    { fa: "بتوانی با `while (scanf(…) == 1)` عددها را تا پایان ورودی بخوانی، بشماری و جمع بزنی.", de: "Du kannst mit `while (scanf(…) == 1)` Zahlen bis zum Ende der Eingabe lesen, zählen und addieren.", en: "You can read, count and add up numbers until the input ends with `while (scanf(…) == 1)`." },
                    { fa: "بتوانی یک حلقه را در جدول ردیابی دنبال کنی.", de: "Du kannst eine Schleife in einer Trace Table verfolgen.", en: "You can follow a loop in a trace table." },
                    { fa: "بتوانی حلقهٔ بی‌پایان را بشناسی و بگویی کدام خط بدنه حلقه را به پایان می‌رساند.", de: "Du kannst eine Endlosschleife erkennen und sagen, welche Zeile im Rumpf die Schleife beendet.", en: "You can recognise an endless loop and say which line in the body brings the loop to an end." },
                ] },
            { id: "C.L16", status: "written",
                title: {"fa": "حلقهٔ for", "de": "Die for-Schleife", "en": "The for Loop"},
                minutes: 25, prereq: ["C.L15"], introduces: ["K.for"],
                topics: [{ id: "control", stage: 6 }],
                cando: [
                    { fa: "بتوانی با `for` یک کار را دقیقاً `n` بار تکرار کنی.", de: "Du kannst mit `for` eine Arbeit genau `n`-mal wiederholen.", en: "You can repeat a job exactly `n` times with `for`." },
                    { fa: "بتوانی سه بخش سرِ `for` را نام ببری و بگویی هر کدام کِی اجرا می‌شود.", de: "Du kannst die drei Teile im Kopf von `for` nennen und sagen, wann jeder läuft.", en: "You can name the three parts of the head of `for` and say when each one runs." },
                    { fa: "بتوانی با گامی جز `++` بشماری: به عقب، دو تا دو تا، سه تا سه تا.", de: "Du kannst mit einem anderen Schritt als `++` zählen: rückwärts, in Zweier-, in Dreierschritten.", en: "You can count with a step other than `++`: backwards, in twos, in threes." },
                    { fa: "بتوانی توضیح دهی چرا شمارندهٔ `for` پس از حلقه وجود ندارد.", de: "Du kannst erklären, warum es den Zähler von `for` nach der Schleife nicht gibt.", en: "You can explain why the `for` counter does not exist after the loop." },
                    { fa: "بتوانی میان `for` و `while` برای یک کار درست انتخاب کنی.", de: "Du kannst für eine Aufgabe richtig zwischen `for` und `while` wählen.", en: "You can choose correctly between `for` and `while` for a job." },
                ] },
            { id: "C.L17", status: "written",
                title: {"fa": "do-while، break و continue", "de": "do-while, break und continue", "en": "do-while, break, continue"},
                minutes: 30, prereq: ["C.L16"], introduces: ["K.do", "K.continue", "K.fn-rand", "K.fn-srand", "K.fn-time"],
                topics: [{ id: "control", stage: 7 }, { id: "io", stage: 9 }],
                cando: [
                    { fa: "بتوانی با `do … while` کاری را دست‌کم یک‌بار انجام دهی و بگویی کِی به `while` ترجیح دارد.", de: "Du kannst mit `do … while` etwas mindestens einmal tun und sagen, wann es besser passt als `while`.", en: "You can do something at least once with `do … while` and say when it fits better than `while`." },
                    { fa: "بتوانی با `break` از حلقه بیرون بپری و با `continue` یک دور را رها کنی.", de: "Du kannst mit `break` aus einer Schleife springen und mit `continue` eine Runde auslassen.", en: "You can jump out of a loop with `break` and skip a round with `continue`." },
                    { fa: "بتوانی پس از ورودی بد دوباره بپرسی و خط بد را دور بیندازی.", de: "Du kannst nach einer schlechten Eingabe erneut fragen und die schlechte Zeile wegwerfen.", en: "You can ask again after bad input and throw the bad line away." },
                    { fa: "بتوانی با `rand` یک عدد تصادفی در یک بازه بسازی.", de: "Du kannst mit `rand` eine Zufallszahl in einem Bereich erzeugen.", en: "You can make a random number in a range with `rand`." },
                    { fa: "بتوانی یک بازی حدس عدد بسازی.", de: "Du kannst ein Zahlenratespiel bauen.", en: "You can build a number-guessing game." },
                ] },
            { id: "C.L18", status: "written",
                title: {"fa": "حلقهٔ تودرتو", "de": "Verschachtelte Schleifen", "en": "Nested Loops"},
                minutes: 25, prereq: ["C.L17"], introduces: [],
                topics: [{ id: "control", stage: 8 }],
                cando: [
                    { fa: "بتوانی یک حلقه را درون حلقهٔ دیگر بگذاری و بگویی بدنهٔ درونی چند بار اجرا می‌شود.", de: "Du kannst eine Schleife in eine andere stellen und sagen, wie oft der innere Rumpf läuft.", en: "You can put one loop inside another and say how many times the inner body runs." },
                    { fa: "بتوانی جدول‌ها و شکل‌هایی مثل مثلث را سطر به سطر چاپ کنی.", de: "Du kannst Tabellen und Formen wie ein Dreieck Zeile für Zeile ausgeben.", en: "You can print tables and shapes such as a triangle line by line." },
                    { fa: "بتوانی مرز حلقهٔ درونی را به شمارندهٔ بیرونی وابسته کنی.", de: "Du kannst die Grenze der inneren Schleife vom äußeren Zähler abhängig machen.", en: "You can make the inner loop's bound depend on the outer counter." },
                    { fa: "بتوانی با یک `bool` از دو حلقه با هم بیرون بیایی.", de: "Du kannst mit einem `bool` beide Schleifen zugleich verlassen.", en: "You can leave two loops at once with a `bool`." },
                    { fa: "بتوانی ببینی چرا دو حلقهٔ تودرتو نباید یک شمارنده داشته باشند.", de: "Du kannst sehen, warum zwei verschachtelte Schleifen keinen gemeinsamen Zähler haben dürfen.", en: "You can see why two nested loops must not share one counter." },
                ] },
            { id: "C.L19", status: "written",
                title: {"fa": "ردیابی و خطای یکی‌کم‌یکی‌زیاد", "de": "Tracing und Off-by-One", "en": "Tracing & Off-by-One"},
                minutes: 30, prereq: ["C.L18"], introduces: [],
                topics: [{ id: "control", stage: 9 }, { id: "types", stage: 6 }],
                cando: [
                    { fa: "بتوانی با سه پرسش (اول، آخر، چند بار) تعداد دورهای هر حلقه را بگویی.", de: "Du kannst mit drei Fragen (erster, letzter, wie oft) die Zahl der Runden jeder Schleife sagen.", en: "You can tell the number of rounds of any loop with three questions (first, last, how many)." },
                    { fa: "بتوانی یک حلقه را روی کاغذ با جدول ردیابی دنبال کنی، مثل امتحان کتبی.", de: "Du kannst eine Schleife auf Papier mit einer Trace Table verfolgen, wie in einer schriftlichen Prüfung.", en: "You can follow a loop on paper with a trace table, as in a written exam." },
                    { fa: "بتوانی خطای یکی‌کم‌یکی‌زیاد را پیدا و درست کنی.", de: "Du kannst einen Off-by-One-Fehler finden und beheben.", en: "You can find and fix an off-by-one error." },
                    { fa: "بتوانی میان `n` چیز دقیقاً `n - 1` جداکننده چاپ کنی.", de: "Du kannst zwischen `n` Dingen genau `n - 1` Trennzeichen ausgeben.", en: "You can print exactly `n - 1` separators between `n` things." },
                    { fa: "بتوانی پیش‌بینی کنی یک جمع یا ضرب در حلقه کِی از `int` بیرون می‌زند.", de: "Du kannst vorhersagen, wann eine Summe oder ein Produkt in einer Schleife über `int` hinauswächst.", en: "You can predict when a sum or product in a loop outgrows `int`." },
                ] },
        ],
        review: { id: "C05.REV", status: "written", minutes: 30,
            cando: [
                { fa: "بتوانی برای هر کار میان `while`، `for` و `do … while` درست انتخاب کنی.", de: "Du kannst für jede Aufgabe richtig zwischen `while`, `for` und `do … while` wählen.", en: "You can choose correctly between `while`, `for` and `do … while` for any job." },
                { fa: "بتوانی تعداد دورهای هر حلقه، تودرتو هم، را بی‌اجرا بگویی.", de: "Du kannst die Zahl der Runden jeder Schleife, auch verschachtelt, ohne Ausführen sagen.", en: "You can tell the number of rounds of any loop, nested ones included, without running it." },
                { fa: "بتوانی هر تعداد ورودی را تا پایان بخوانی و پس از ورودی بد دوباره بپرسی.", de: "Du kannst beliebig viele Eingaben bis zum Ende lesen und nach schlechten Eingaben erneut fragen.", en: "You can read any amount of input to the end and ask again after bad input." },
                { fa: "بتوانی روی کامپیوتر خودت ورودی را با Ctrl+D (یا Ctrl+Z) تمام کنی و حلقهٔ بی‌پایان را با Ctrl+C متوقف کنی.", de: "Du kannst auf deinem Rechner die Eingabe mit Strg+D (oder Strg+Z) beenden und eine Endlosschleife mit Strg+C anhalten.", en: "You can end the input with Ctrl+D (or Ctrl+Z) and stop an endless loop with Ctrl+C on your own computer." },
                { fa: "بتوانی برنامه‌ای مثل آزمون عدد اول را از صفر بنویسی.", de: "Du kannst ein Programm wie einen Primzahltest von null an schreiben.", en: "You can write a program such as a prime test from zero." },
            ] },
    };
})(typeof window !== "undefined" ? window : globalThis);
