# Síla a ligy

Import z ./strength. Vstupy jsou validované záznamy podle režimu cviku, unikátní ID a místní datum today ve formátu YYYY-MM-DD. Po editaci nebo smazání volej výpočet nad aktuálním seznamem.

- estimate(kg, reps, rpe?) vrací n, e1rm a lowAccuracy.
- rank(value, thresholds) přijímá pět přísně rostoucích prahů. progress je podíl aktuálního stupně, remaining zbývající výkon. radar je 0–1, Beginner začíná na 0,2. Pod prvním kladným prahem je poloha úměrná výkonu.
- evaluateEntry(mode, entry, catalog?) vrací Rating nebo klíč důvodu nedostupnosti. U opakování zaokrouhli cílový práh pro zobrazení nahoru.
- summarize(exercise, entries, today, catalog?) vrací best (e1RM, čistá opakování, přidané kg se znaménkem, sekundy či metry), goalPercent bez omezení na 100 %, heaviest, byReps, dailyVolume, chronologické days, ratings podle ID a nejlepší history a form. Objem počítáme jen pro činku. Pro dopomoc je cílová metrika přidaná váha, procento tedy může být záporné.
- overview(exercises, entries, today, catalog?) zahrnuje summaries podle ID, globální history a form, activity podle data, estimatedTotal a missing. Předej i archivované cviky. Pro osy použij history?.radar a form?.radar, chybějící hodnoty ponech jako mezery.

## Standardy
[Strength Level](https://strengthlevel.com/strength-standards) · verze sl-2026-12-17. Pro 12 cviků jsou zahrnuty tabulky podle tělesné hmotnosti a pohlaví. Kliky, shyby a dipy hodnotíme podle opakování. Ostatní cviky podle e1RM. Leg press odpovídá variantě sled leg press. Hranice pod jedno opakování je uložena jako nula. Při shodě nulových hranic se přeskočí prázdný interval. Záznamy bez verze zůstávají na první verzi.
