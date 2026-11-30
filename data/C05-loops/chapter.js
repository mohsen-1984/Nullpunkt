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
            { id: "C.L17", status: "planned", title: {"fa": "do-while، break و continue", "de": "do-while, break und continue", "en": "do-while, break, continue"} },
            { id: "C.L18", status: "planned", title: {"fa": "حلقهٔ تودرتو", "de": "Verschachtelte Schleifen", "en": "Nested Loops"} },
            { id: "C.L19", status: "planned", title: {"fa": "ردیابی و خطای یکی‌کم‌یکی‌زیاد", "de": "Tracing und Off-by-One", "en": "Tracing & Off-by-One"} },
        ],
        review: { id: "C05.REV", status: "planned" },
    };
})(typeof window !== "undefined" ? window : globalThis);
